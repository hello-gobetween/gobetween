import { allowRequest, tooManyRequests } from '../_lib/guard';

type Env = {
  RESEND_API_KEY?: string;
  ENQUIRY_WEBHOOK_URL?: string;
  RESEND_FROM?: string;
};

type ContactPayload = {
  name?: string;
  email?: string;
  businessOrWebsite?: string;
  message?: string;
  companyWebsite?: string;
};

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

function cleanMessage(value: unknown, max: number) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);
}

async function readPayload(request: Request): Promise<ContactPayload> {
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await request.json()) as ContactPayload;
  }
  const form = await request.formData();
  return {
    name: String(form.get('name') ?? ''),
    email: String(form.get('email') ?? ''),
    businessOrWebsite: String(form.get('businessOrWebsite') ?? ''),
    message: String(form.get('message') ?? ''),
    companyWebsite: String(form.get('companyWebsite') ?? ''),
  };
}

function mailtoFor(payload: { name: string; email: string; businessOrWebsite: string; message: string }) {
  const subject = `Website enquiry — ${payload.name}`;
  const body = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Business name or website: ${payload.businessOrWebsite || 'Not provided'}`,
    '',
    payload.message,
  ].join('\n');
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
  if (!allowRequest(context.request, 'contact')) {
    return tooManyRequests();
  }

  try {
    const raw = await readPayload(context.request);
    if (clean(raw.companyWebsite, 200)) {
      return json({ ok: true, delivered: true, message: 'Thanks. We have received your message.' });
    }

    const name = clean(raw.name, 120);
    const email = clean(raw.email, 120).toLowerCase();
    const businessOrWebsite = clean(raw.businessOrWebsite, 200);
    const message = cleanMessage(raw.message, 2000);

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = 'Please add your name.';
    if (!isEmail(email)) errors.email = 'Please add a valid email address.';
    if (message.length < 2) errors.message = 'Please add a short message.';
    if (Object.keys(errors).length) {
      return json({ ok: false, errors }, 400);
    }

    const payload = { name, email, businessOrWebsite, message, source: 'contact' };
    const mailto = mailtoFor(payload);
    const text = [
      'New website enquiry',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Business name or website: ${businessOrWebsite || 'Not provided'}`,
      '',
      message,
    ].join('\n');

    if (context.env.RESEND_API_KEY) {
      await sendResend(context.env, `[Contact] Website enquiry — ${name}`, text, email);
      return json({
        ok: true,
        delivered: true,
        message: 'Thanks. Your message has been sent. We will reply by email.',
      });
    }

    if (context.env.ENQUIRY_WEBHOOK_URL) {
      await sendWebhook(context.env.ENQUIRY_WEBHOOK_URL, payload);
      return json({
        ok: true,
        delivered: true,
        message: 'Thanks. Your message has been sent. We will reply by email.',
      });
    }

    return json({
      ok: true,
      delivered: false,
      fallback: true,
      mailto,
      message:
        'This form is not connected to email delivery yet. Please email hello@gobetween.au with your name and message.',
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
  return json({ ok: false, message: 'Use POST to send a contact message.' }, 405);
}
