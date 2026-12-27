const EMAIL = 'hello@gobetween.au';

type FormResult = {
  ok?: boolean;
  delivered?: boolean;
  fallback?: boolean;
  message?: string;
  mailto?: string;
  errors?: Record<string, string>;
};

function setStatus(form: HTMLFormElement, message: string, tone: 'ok' | 'warn' | 'error') {
  const status = form.querySelector<HTMLElement>('[data-status]');
  if (!status) return;
  status.dataset.tone = tone;
  status.innerHTML = message;
}

function mailtoLink(subject: string, body: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function fallbackMessage(mailto: string) {
  return `Thanks — this form is not connected to email delivery yet. Please send the same details to <a href="${mailto}">${EMAIL}</a> and we will look after it from there.`;
}

function showCheckupThanks(form: HTMLFormElement) {
  const shell = form.closest('.form-shell') ?? form;
  const fields = form.querySelector<HTMLElement>('.form-grid');
  const intro = shell.querySelector<HTMLElement>('[data-form-intro]');
  const thanks = form.querySelector<HTMLElement>('[data-thanks]');
  if (fields) fields.hidden = true;
  if (intro) intro.hidden = true;
  if (thanks) thanks.hidden = false;
}

async function postJson(endpoint: string, payload: Record<string, string>) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => ({}))) as FormResult;
  return { response, data };
}

function formValues(form: HTMLFormElement) {
  const values: Record<string, string> = {};
  const data = new FormData(form);
  for (const [key, value] of data.entries()) {
    values[key] = String(value);
  }
  if (!values.newsletter) values.newsletter = '';
  return values;
}

export function bindEnquiryForm(form: HTMLFormElement) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = formValues(form);
    const businessName = values.businessName?.trim() ?? '';
    const town = values.town?.trim() ?? '';
    const email = values.email?.trim() ?? '';

    if (businessName.length < 2 || town.length < 2 || !email.includes('@')) {
      setStatus(form, 'Please add your business name, town, and a valid email.', 'error');
      return;
    }

    const offer = values.offer === 'new-year-special' ? 'new-year-special' : '';
    const mailto = mailtoLink(
      offer ? `New Year Special application — ${businessName}` : `Searchlight Report registration — ${businessName}`,
      `Business name: ${businessName}\nTown / region: ${town}\nEmail: ${email}\nThe Round-up: ${values.newsletter ? 'Yes' : 'No'}${offer ? '\nOffer: New Year Special' : ''}`,
    );

    setStatus(form, 'Sending your request…', 'warn');

    try {
      const { response, data } = await postJson('/api/enquiry', values);
      if (data.errors) {
        setStatus(form, Object.values(data.errors).join(' '), 'error');
        return;
      }
      if (response.status === 429) {
        setStatus(form, data.message || 'Too many requests from this connection. Please wait a few minutes, or email hello@gobetween.au.', 'error');
        return;
      }
      if (response.ok && data.delivered) {
        setStatus(
          form,
          data.message ||
            (offer
              ? 'Thanks. Your New Year Special application is in. We will email you shortly.'
              : 'Thanks. You are registered for your Searchlight Report. We will email it within 2 business days.'),
          'ok',
        );
        form.reset();
        showCheckupThanks(form);
        return;
      }
      setStatus(form, data.message || fallbackMessage(data.mailto || mailto), 'warn');
    } catch {
      setStatus(form, fallbackMessage(mailto), 'warn');
    }
  });
}

export function bindContactForm(form: HTMLFormElement) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = formValues(form);
    const name = values.name?.trim() ?? '';
    const email = values.email?.trim() ?? '';
    const businessOrWebsite = values.businessOrWebsite?.trim() ?? '';
    const message = values.message?.trim() ?? '';

    if (name.length < 2 || !email.includes('@') || message.length < 2) {
      setStatus(form, 'Please add your name, a valid email, and a short message.', 'error');
      return;
    }

    const mailto = mailtoLink(
      `Website enquiry — ${name}`,
      `Name: ${name}\nEmail: ${email}\nBusiness name or website: ${businessOrWebsite || 'Not provided'}\n\n${message}`,
    );

    setStatus(form, 'Sending your message…', 'warn');

    try {
      const { response, data } = await postJson('/api/contact', values);
      if (data.errors) {
        setStatus(form, Object.values(data.errors).join(' '), 'error');
        return;
      }
      if (response.status === 429) {
        setStatus(form, data.message || 'Too many requests from this connection. Please wait a few minutes, or email hello@gobetween.au.', 'error');
        return;
      }
      if (response.ok && data.delivered) {
        setStatus(form, data.message || 'Thanks. Your message has been sent. We will reply by email.', 'ok');
        form.reset();
        return;
      }
      setStatus(form, fallbackMessage(data.mailto || mailto), 'warn');
    } catch {
      setStatus(form, fallbackMessage(mailto), 'warn');
    }
  });
}

export function bindNewsletterForm(form: HTMLFormElement) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const values = formValues(form);
    const email = values.email?.trim() ?? '';

    if (!email.includes('@')) {
      setStatus(form, 'Please add a valid email address.', 'error');
      return;
    }

    const mailto = mailtoLink(
      'The Round-up',
      `Please add this email to The Round-up:\n${email}`,
    );

    setStatus(form, 'Sending your request…', 'warn');

    try {
      const { response, data } = await postJson('/api/newsletter', values);
      if (data.errors) {
        setStatus(form, Object.values(data.errors).join(' '), 'error');
        return;
      }
      if (response.status === 429) {
        setStatus(form, data.message || 'Too many requests from this connection. Please wait a few minutes, or email hello@gobetween.au.', 'error');
        return;
      }
      if (response.ok && data.delivered) {
        setStatus(form, data.message || 'Thanks. You are on the list for The Round-up.', 'ok');
        form.reset();
        return;
      }
      setStatus(form, fallbackMessage(data.mailto || mailto), 'warn');
    } catch {
      setStatus(form, fallbackMessage(mailto), 'warn');
    }
  });
}
