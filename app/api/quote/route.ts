export async function POST(req: Request) {
  const formData = await req.formData()

  // For now: log the request on the server (works locally)
  // Later: we’ll send this to email (Resend) or a webhook.
  const payload = Object.fromEntries(formData.entries())
  console.log('QUOTE REQUEST:', payload)

  return new Response(
    `Thanks! Your request was received.`,
    { status: 200, headers: { 'content-type': 'text/plain' } }
  )
}