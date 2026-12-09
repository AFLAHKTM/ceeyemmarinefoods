import { ImageResponse } from 'next/og';

export const alt = 'Ceeyem Marine Foods Sales Receipt';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function ReceiptPreview() {
  return new ImageResponse(
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: 90,
      background: '#102638',
      color: '#fff',
    }}>
      <div style={{ color: '#e5bd73', fontSize: 34, letterSpacing: 5 }}>CEEYEM MARINE FOODS</div>
      <div style={{ fontSize: 94, marginTop: 24 }}>Sales Receipt</div>
      <div style={{ width: 130, height: 6, background: '#e5bd73', marginTop: 32 }} />
    </div>,
    size,
  );
}
