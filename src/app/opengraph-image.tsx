import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = 'CodeBravo.ng: operations platform for Nigerian teams';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        background: '#0a1220',
        color: '#eef2f8',
      }}
    >
      <div style={{ fontSize: 40, fontWeight: 800, color: '#fb923c' }}>CodeBravo.ng</div>
      <div style={{ fontSize: 76, fontWeight: 800, marginTop: 24, lineHeight: 1.1 }}>
        {site.tagline}
      </div>
      <div style={{ fontSize: 30, marginTop: 32, color: '#a3b1c6' }}>
        Incidents · Teams · Equipment · Specialist modules
      </div>
    </div>,
    size,
  );
}
