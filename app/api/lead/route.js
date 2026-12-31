import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const DEFAULT_RECIPIENTS = 'info@paymydine.com, a.firoozi@paymydine.com, mirani@paymydine.com';

function clean(value, max = 2000) {
  return String(value || '').trim().slice(0, max);
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function recipientsList() {
  return (process.env.LEAD_TO || DEFAULT_RECIPIENTS)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

async function sendLeadEmail(record) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !user || !pass) {
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = String(process.env.SMTP_SECURE || 'true') !== 'false';
  const from = process.env.SMTP_FROM || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000
  });

  const isPlan = record.type === 'plan';
  const isConfig = record.type === 'config';
  const subject = isPlan
    ? `PayMyDine website: Plan request – ${record.plan || 'Plan'} (${record.id})`
    : isConfig
      ? `PayMyDine website: Hardware configuration – ${record.company || record.name} (${record.id})`
      : `PayMyDine website: Demo request – ${record.name} (${record.id})`;

  const rows = [
    ['Type', isPlan ? 'Plan activation request' : isConfig ? 'Hardware configuration request' : 'Demo request'],
    ['Reference', record.id],
    ['Plan', record.plan],
    ['Price', record.price],
    ['Name', record.name],
    ['Email', record.email],
    ['Phone', record.phone],
    ['Restaurant / Company', record.company],
    ['Country', record.country],
    ['Locations', record.locations],
    ['Restaurant setup', record.setup],
    ['Current POS', record.pos],
    ['Message', record.message],
    ['Language', record.locale],
    ['Page', record.page],
    ['Source', record.source],
    ['Received', record.receivedAt]
  ].filter(([, value]) => value);

  const text = rows.map(([label, value]) => `${label}: ${value}`).join('\n');
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;color:#102f27;line-height:1.55">
      <h2 style="margin:0 0 14px">${escapeHtml(subject)}</h2>
      <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:680px">
        ${rows.map(([label, value]) => `
          <tr>
            <td style="border:1px solid #dde7df;background:#f4f8f5;font-weight:700;width:210px;vertical-align:top">${escapeHtml(label)}</td>
            <td style="border:1px solid #dde7df;vertical-align:top">${escapeHtml(value)}</td>
          </tr>`).join('')}
      </table>
    </div>`;

  await transporter.sendMail({
    from: `"PayMyDine Website" <${from}>`,
    to: recipientsList(),
    replyTo: record.email,
    subject,
    text,
    html
  });

  return { sent: true };
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Simple honeypot: real visitors never fill this hidden field.
    if (clean(body.website)) {
      return NextResponse.json({ ok: true, id: 'PMD-RECEIVED' });
    }

    const email = clean(body.email, 200);
    const name =
      clean(body.name, 200) ||
      [clean(body.firstName, 100), clean(body.lastName, 100)].filter(Boolean).join(' ');

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'invalid_input' }, { status: 400 });
    }

    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
    const id = `PMD-${datePart}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const record = {
      id,
      receivedAt: now.toISOString(),
      type: clean(body.type, 60) || 'demo',
      locale: clean(body.locale, 10) || 'en',
      plan: clean(body.plan, 80),
      price: clean(body.price, 40),
      name,
      email,
      phone: clean(body.phone, 60),
      company: clean(body.company, 200),
      country: clean(body.country, 100),
      locations: clean(body.locations, 40),
      setup: clean(body.setup, 120),
      pos: clean(body.pos, 120),
      message: clean(body.message, 3000),
      page: clean(body.page, 200),
      source: clean(body.source, 120)
    };

    let emailSent = false;
    let emailError = '';

    try {
      const result = await sendLeadEmail(record);
      emailSent = Boolean(result.sent);
    } catch (mailError) {
      emailError = clean(mailError?.message || 'mail_failed', 300);
      // eslint-disable-next-line no-console
      console.error('PayMyDine lead email failed', emailError);
    }

    record.emailSent = emailSent;
    if (emailError) record.emailError = emailError;

    const dir = process.env.PMD_LEADS_DIR || path.join(process.cwd(), 'storage');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'leads.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');

    return NextResponse.json({ ok: true, id, emailSent });
  } catch (error) {
    return NextResponse.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}
