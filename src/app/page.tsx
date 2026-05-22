'use client';

import { FormEvent, useState } from 'react';

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setFeedback('Sending SMS...');

    try {
      const res = await fetch('/api/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, message }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Unable to send SMS.');

      setStatus('success');
      setFeedback(`Message sent successfully. SID: ${data.sid}`);
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return (
    <main style={{ maxWidth: 520, margin: '64px auto', padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Send an SMS with Twilio</h1>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16, marginTop: 24 }}>
        <label>
          <div style={{ marginBottom: 8 }}>Phone number</div>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+15551234567"
            required
            style={{ width: '100%', padding: 12 }}
          />
        </label>

        <label>
          <div style={{ marginBottom: 8 }}>Message</div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hello from Twilio"
            required
            rows={5}
            style={{ width: '100%', padding: 12 }}
          />
        </label>

        <button type="submit" disabled={status === 'loading'} style={{ padding: 12, cursor: 'pointer' }}>
          {status === 'loading' ? 'Sending...' : 'Send SMS'}
        </button>
      </form>

      {status !== 'idle' && (
        <p style={{ marginTop: 20, padding: 12, borderRadius: 8, color: status === 'success' ? '#0f5132' : '#842029', background: status === 'success' ? '#d1e7dd' : '#f8d7da' }}>
          {feedback}
        </p>
      )}
    </main>
  );
}
