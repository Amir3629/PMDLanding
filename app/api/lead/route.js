import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function clean(value, max = 2000) {
  return String(value || '').trim().slice(0, max);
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

    const dir = process.env.PMD_LEADS_DIR || path.join(process.cwd(), 'storage');
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, 'leads.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');

    return NextResponse.json({ ok: true, id });
  } catch (error) {
    return NextResponse.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}
