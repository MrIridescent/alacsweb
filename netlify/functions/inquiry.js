const allowedOrigin = process.env.URL || '*';

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  },
  body: JSON.stringify(body)
});

const escapeHtml = value => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

exports.handler = async event => {
  if (event.httpMethod === 'OPTIONS') return json(204, {});
  if (event.httpMethod !== 'POST') return json(405, {error: 'Method not allowed.'});

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error('Missing Resend environment configuration.');
    return json(500, {error: 'Inquiry service is not configured.'});
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return json(400, {error: 'Invalid request.'});
  }

  const name = String(payload.name || '').trim();
  const email = String(payload.email || '').trim();
  const interest = String(payload.interest || 'General inquiry').trim();
  const message = String(payload.message || '').trim();
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email) || name.length > 120 || email.length > 254 || message.length > 5000) {
    return json(400, {error: 'Please provide valid inquiry details.'});
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Artsy Luxuria inquiry — ${interest}`,
      html: `<h2>New atelier inquiry</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Interest:</strong> ${escapeHtml(interest)}</p><p><strong>Project note:</strong></p><p>${escapeHtml(message).replaceAll('\n', '<br>')}</p>`
    })
  });

  if (!response.ok) {
    console.error('Resend request failed:', response.status);
    return json(502, {error: 'The inquiry could not be delivered.'});
  }
  return json(200, {ok: true});
};
