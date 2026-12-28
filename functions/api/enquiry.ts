import { allowRequest, tooManyRequests } from '../_lib/guard';

type Env = {
  RESEND_API_KEY?: string;
  ENQUIRY_WEBHOOK_URL?: string;
  RESEND_FROM?: string;
};

type EnquiryPayload = {
  businessName?: string;
  town?: string;
  email?: string;
  newsletter?: string;
  offer?: string;
  offerCheck?: string;
  companyWebsite?: string;
};

const NEW_YEAR_OFFER = 'new-year-special';

const TO = 'hello@gobetween.au';

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clean(value: unknown, max: number) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

async function readPayload(request: Request): Promise<EnquiryPayload> {
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await request.json()) as EnquiryPayload;
  }
  const form = await request.formData();
  return {
    businessName: String(form.get('businessName') ?? ''),
    town: String(form.get('town') ?? ''),
    email: String(form.get('email') ?? ''),
    newsletter: String(form.get('newsletter') ?? ''),
    offer: String(form.get('offer') ?? form.get('offerCheck') ?? ''),
    companyWebsite: String(form.get('companyWebsite') ?? ''),
  };
}

function offerLabel(offer: string) {
  return offer === NEW_YEAR_OFFER ? 'New Year Special' : '';
}

function mailtoFor(payload: { businessName: string; town: string; email: string; newsletter: boolean; offer: string }) {
  const special = offerLabel(payload.offer);
  const subject = special
    ? `New Year Special application — ${payload.businessName}`
    : `Searchlight Report registration — ${payload.businessName}`;
  const body = [
    `Business name: ${payload.businessName}`,
    `Town / region: ${payload.town}`,
    `Email: ${payload.email}`,
    `The Round-up: ${payload.newsletter ? 'Yes' : 'No'}`,
    special ? `Offer: ${special}` : '',
  ]
    .filter(Boolean)
    .join('\n');
  return `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

async function sendResend(env: Env, subject: string, text: string, replyTo: string) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.RESEND_FROM || `Go Between <${TO}>`,
      to: [TO],
      reply_to: replyTo,
      subject,
      text,
    }),
  });
  if (!response.ok) {
    throw new Error(`Resend failed with ${response.status}`);
  }
}

async function sendWebhook(url: string, payload: unknown) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Webhook failed with ${response.status}`);
  }
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  if (!allowRequest(context.request, 'enquiry')) {
    return tooManyRequests();
  }

  try {
    const raw = await readPayload(context.request);
    if (clean(raw.companyWebsite, 200)) {
      return json({ ok: true, delivered: true, message: 'Thanks. We have received your request.' });
    }

    const businessName = clean(raw.businessName, 120);
    const town = clean(raw.town, 80);
    const email = clean(raw.email, 120).toLowerCase();
    const newsletter = ['yes', 'on', 'true', '1'].includes(String(raw.newsletter ?? '').toLowerCase());
    const offerCandidate = clean(raw.offer || raw.offerCheck, 40);
    const offer = offerCandidate === NEW_YEAR_OFFER ? NEW_YEAR_OFFER : '';
    const special = offerLabel(offer);

    const errors: Record<string, string> = {};
    if (businessName.length < 2) errors.businessName = 'Please add your business name.';
    if (town.length < 2) errors.town = 'Please add your town or region.';
    if (!isEmail(email)) errors.email = 'Please add a valid email address.';
    if (Object.keys(errors).length) {
      return json({ ok: false, errors }, 400);
    }

    const payload = { businessName, town, email, newsletter, offer, source: 'enquiry' };
    const mailto = mailtoFor(payload);
    const text = [
      special ? 'New Year Special application' : 'New Searchlight Report registration',
      '',
      `Business name: ${businessName}`,
      `Town / region: ${town}`,
      `Email: ${email}`,
      `The Round-up: ${newsletter ? 'Yes' : 'No'}`,
      special ? `Offer: ${special}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const successMessage = special
      ? 'Thanks. Your New Year Special application is in. We will email you shortly.'
      : 'Thanks. You are registered for your Searchlight Report. We will email it within 2 business days.';
    const subject = special
      ? `[New Year Special] Application — ${businessName}`
      : `[Searchlight Report] New registration — ${businessName}`;

    if (context.env.RESEND_API_KEY) {
      await sendResend(context.env, subject, text, email);
      return json({
        ok: true,
        delivered: true,
        message: successMessage,
      });
    }

    if (context.env.ENQUIRY_WEBHOOK_URL) {
      await sendWebhook(context.env.ENQUIRY_WEBHOOK_URL, payload);
      return json({
        ok: true,
        delivered: true,
        message: successMessage,
      });
    }

    return json({
      ok: true,
      delivered: false,
      fallback: true,
      mailto,
      message:
        'This form is not connected to email delivery yet. Please email hello@gobetween.au with your business name, town, and best email.',
    });
  } catch {
    return json(
      {
        ok: false,
        fallback: true,
        message: 'Something went wrong sending the form. Please email hello@gobetween.au instead.',
      },
      500,
    );
  }
}

export async function onRequest(context: { request: Request; env: Env }) {
  if (context.request.method === 'POST') return onRequestPost(context);
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }
  return json({ ok: false, message: 'Use POST to register for your Searchlight Report.' }, 405);
}
