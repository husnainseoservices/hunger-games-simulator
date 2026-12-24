import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const victor = (searchParams.get('victor') || 'Who wins your Games?').slice(0, 60);
  const edition = (searchParams.get('edition') || 'Hunger Games Simulator').slice(0, 60);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#080a06', color: '#e8e0d0', fontFamily: 'serif' }}>
        <div style={{ fontSize: 28, letterSpacing: 8, color: '#d4a017' }}>👑 VICTOR</div>
        <div style={{ fontSize: 84, fontWeight: 900, color: '#d4a017', margin: '20px 0' }}>{victor}</div>
        <div style={{ fontSize: 32, color: '#a09880' }}>{edition}</div>
        <div style={{ fontSize: 24, color: '#8a8271', marginTop: 30 }}>hungergamessimulators.com</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
