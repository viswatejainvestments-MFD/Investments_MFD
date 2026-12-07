// Single integration point for enquiries.
// Set VITE_LEAD_ENDPOINT to a backend/serverless URL (CRM, database, WhatsApp Business API,
// email service). Keep all secrets on that server, never in this frontend code.
export async function submitLead(lead) {
  const url = import.meta.env.VITE_LEAD_ENDPOINT
  const payload = { ...lead, source: 'yours-wealth-web', submittedAt: new Date().toISOString() }
  if (!url) {
    console.info('[placeholder] Lead not sent. Set VITE_LEAD_ENDPOINT.', payload)
    await new Promise((r) => setTimeout(r, 700))
    return { ok: true, placeholder: true }
  }
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  if (!res.ok) throw new Error('Submission failed')
  return { ok: true }
}

