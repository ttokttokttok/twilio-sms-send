import { NextResponse } from 'next/server';
import twilio from 'twilio';

export async function POST(req: Request) {
  try {
    const { phoneNumber, message } = await req.json();

    if (!phoneNumber || !message) {
      return NextResponse.json({ error: 'Phone number and message are required.' }, { status: 400 });
    }

    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_FROM_NUMBER;

    if (!accountSid || !authToken || !fromNumber) {
      return NextResponse.json({ error: 'Missing Twilio environment variables.' }, { status: 500 });
    }

    const client = twilio(accountSid, authToken);
    const sms = await client.messages.create({ to: phoneNumber, from: fromNumber, body: message });

    return NextResponse.json({ success: true, sid: sms.sid });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to send SMS.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
