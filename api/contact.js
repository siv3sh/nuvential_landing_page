// Emails a contact form message through Resend, in our own layout.
// Needs RESEND_API_KEY in Vercel. On any error the form falls back to Web3Forms.
import process from 'node:process';

const FROM = 'Nuential website <website@nuential.com>';
const TO = 'hello@nuential.com';
const LIMITS = { name: 100, email: 254, projectType: 60, message: 5000 };
const RESEND_TIMEOUT_MS = 6000;

const FONT = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;";

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function row(label, valueHtml) {
  const cell = `${FONT}padding:10px 0;border-bottom:1px solid #E8E8E2;vertical-align:top;`;
  return `<tr>
    <td style="${cell}width:110px;font-size:14px;color:#667085">${label}</td>
    <td style="${cell}font-size:15px;color:#0B1220;word-break:break-word">${valueHtml}</td>
  </tr>`;
}

function emailHtml({ name, email, projectType, message }) {
  const firstName = name.split(/\s+/)[0];
  const received = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Re: your message to Nuential')}&body=${encodeURIComponent(`Hi ${firstName},\r\n\r\n`)}`;

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>New project enquiry</title></head>
<body style="margin:0;background:#FAFAF7">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(message.slice(0, 110))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAFAF7"><tr><td align="center" style="padding:28px 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
  <tr><td style="padding:0 4px 18px"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td><img src="https://nuential.com/icon-192.png" width="32" height="32" alt="" style="display:block;border-radius:8px"></td>
    <td style="${FONT}padding-left:10px;font-size:16px;font-weight:600;color:#0B1220">Nuential</td>
  </tr></table></td></tr>
  <tr><td style="background:#ffffff;border:1px solid #E8E8E2;border-top:3px solid #4F46E5;border-radius:14px;padding:28px 24px">
    <h1 style="${FONT}margin:0 0 4px;font-size:22px;line-height:1.3;color:#0B1220">New project enquiry</h1>
    <p style="${FONT}margin:0 0 18px;font-size:15px;color:#4B5563">From ${escapeHtml(name)}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4EF;border-radius:10px"><tr>
      <td style="${FONT}padding:16px 18px;font-size:16px;line-height:1.6;color:#0B1220;word-break:break-word">${escapeHtml(message).replace(/\r?\n/g, '<br>')}</td>
    </tr></table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:14px 0 24px">
      ${row('Email', `<a href="mailto:${escapeHtml(encodeURIComponent(email))}" style="color:#4F46E5">${escapeHtml(email)}</a>`)}
      ${row('Project type', escapeHtml(projectType))}
      ${row('Received', `${received} IST`)}
    </table>
    <a href="${escapeHtml(replyHref)}" style="${FONT}display:inline-block;background:#4F46E5;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;padding:13px 24px;border-radius:999px">Reply to ${escapeHtml(firstName)}</a>
  </td></tr>
  <tr><td style="${FONT}padding:16px 4px;font-size:13px;color:#667085">Sent from the contact form on <a href="https://nuential.com" style="color:#667085">nuential.com</a></td></tr>
</table></td></tr></table>
</body>
</html>`;
}

const fail = (status) => Response.json({ success: false }, { status });

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const data = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = typeof body?.[field] === 'string' ? body[field].trim() : '';
    if (!value || value.length > max) return fail(400);
    data[field] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return fail(400);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return fail(503);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        to: TO,
        reply_to: data.email,
        subject: `Project enquiry from ${data.name}: ${data.projectType}`.replace(/\s+/g, ' '),
        html: emailHtml(data),
        text: `${data.message}\n\nName: ${data.name}\nEmail: ${data.email}\nProject type: ${data.projectType}`,
      }),
    });
    if (!res.ok) {
      console.error('Resend refused the email', res.status, await res.text());
      return fail(502);
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error('Could not reach Resend', error);
    return fail(502);
  }
}
