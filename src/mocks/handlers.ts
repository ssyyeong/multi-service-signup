import { http, HttpResponse, delay } from 'msw';

interface VerifyRequestBody {
  mobile: string;
  code: string;
}

export const handlers = [
  http.post('/api/verify', async ({ request }) => {
    const body = (await request.json()) as VerifyRequestBody;
    const { code } = body;

    // 0.5 ~ 1.5초 랜덤 지연
    const delayMs = Math.floor(Math.random() * 1000) + 500;
    await delay(delayMs);

    if (code === '999999') {
      return HttpResponse.json({ error: 'INTERNAL' }, { status: 500 });
    }

    if (code === '123456') {
      return HttpResponse.json({ verified: true }, { status: 200 });
    }

    return HttpResponse.json(
      { verified: false, reason: 'MISMATCH' },
      { status: 200 }
    );
  }),
];
