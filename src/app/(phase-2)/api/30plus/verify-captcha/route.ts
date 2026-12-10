export async function POST(request: Request) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return Response.json({ verified: false }, { status: 503 });

  const body: unknown = await request.json().catch(() => null);
  const token = body && typeof body === 'object' && 'token' in body ? body.token : null;
  if (typeof token !== 'string' || !token || token.length > 4096) {
    return Response.json({ verified: false }, { status: 400 });
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return Response.json({ verified: false }, { status: 502 });
    const { success } = await response.json();
    return Response.json({ verified: success === true }, { status: success === true ? 200 : 422 });
  } catch {
    return Response.json({ verified: false }, { status: 502 });
  }
}
