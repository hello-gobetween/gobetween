import { allowRequest, tooManyRequests } from '../_lib/guard';

type Env = {
  RESEND_API_KEY?: string;
  NEWSLETTER_WEBHOOK_URL?: string;
  ENQUIRY_WEBHOOK_URL?: string;
  RESEND_FROM?: string;
};

type NewsletterPayload = {
  email?: string;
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

async function readPayload(request: Request): Promise<NewsletterPayload> {
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return (await request.json()) as NewsletterPayload;
  }
  const form = await request.formData();
  return {
    email: String(form.get('email') ?? ''),
    companyWebsite: String(form.get('companyWebsite') ?? ''),
  };
}

function mailtoFor(email: string) {
  const subject = 'The Round-up';
  const body = `Please add this email to The Round-up:\n${email}`;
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
  if (!allowRequest(context.request, 'newsletter')) {
    return tooManyRequests();
  }

  try {
    const raw = await readPayload(context.request);
    if (clean(raw.companyWebsite, 200)) {
      return json({ ok: true, delivered: true, message: 'Thanks. You are on the list.' });
    }

    const email = clean(raw.email, 120).toLowerCase();
    if (!isEmail(email)) {
      return json({ ok: false, errors: { email: 'Please add a valid email address.' } }, 400);
    }

    const payload = { email, source: 'newsletter' };
    const mailto = mailtoFor(email);
    const webhook = context.env.NEWSLETTER_WEBHOOK_URL || context.env.ENQUIRY_WEBHOOK_URL;

    if (context.env.RESEND_API_KEY) {
      await sendResend(
        context.env,
        '[Guide / The Round-up] New sign-up',
        `Please add this email to The Round-up:\n${email}`,
        email,
      );
      return json({
        ok: true,
        delivered: true,
        message: 'Thanks. You are on the list for The Round-up.',
      });
    }

    if (webhook) {
      await sendWebhook(webhook, payload);
      return json({
        ok: true,
        delivered: true,
        message: 'Thanks. You are on the list for The Round-up.',
      });
    }

    return json({
      ok: true,
      delivered: false,
      fallback: true,
      mailto,
      message:
        'This form is not connected to email delivery yet. Please email hello@gobetween.au to join The Round-up.',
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
  return json({ ok: false, message: 'Use POST to join The Round-up.' }, 405);
}
