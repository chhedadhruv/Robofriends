import { ImageResponse } from 'next/og';

export const alt = 'Robofriends - Meet Your Robot Friends';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#667eea,#764ba2 50%,#f5576c)', color: '#fff' }}>
        <div style={{ fontSize: 120, fontWeight: 800 }}>Robofriends</div>
        <div style={{ fontSize: 40, marginTop: 16, opacity: 0.9 }}>Meet your friendly neighborhood robots</div>
      </div>
    ),
    size
  );
}
