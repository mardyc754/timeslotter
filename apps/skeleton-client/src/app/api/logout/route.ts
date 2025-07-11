import { deleteCookie } from 'cookies-next/server';
import { type NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const res = new NextResponse(JSON.stringify({ message: 'Logged out' }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    }
  });

  // reset authToken cookie
  await deleteCookie('authToken', { req, res });

  return res;
}
