import { ImageResponse } from 'next/og';

export const alt = 'Aryes Client — PvP Client para Minecraft Java';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #07080f 0%, #100e28 52%, #1a1240 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -180,
            right: -140,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(139,108,255,0.55), rgba(139,108,255,0))',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -220,
            left: -120,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: 'radial-gradient(circle, rgba(49,217,239,0.3), rgba(49,217,239,0))',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #a78bfa, #6d5cff 55%, #31d9ef)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#070912',
              fontSize: 38,
              fontWeight: 800,
            }}
          >
            A
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 6 }}>ARYES</div>
            <div style={{ fontSize: 14, letterSpacing: 8, color: '#9a9fbd' }}>CLIENT</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 24, color: '#c4b5fd', letterSpacing: 2 }}>
            MINECRAFT JAVA EDITION · PVP CLIENT
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 940,
            }}
          >
            <span>Transforme seu&nbsp;</span>
            <span style={{ color: '#a78bfa' }}>PvP&nbsp;</span>
            <span>em&nbsp;</span>
            <span style={{ color: '#31d9ef' }}>vitória.</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '14px 24px',
              borderRadius: 9999,
              border: '1px solid rgba(139,108,255,0.5)',
              background: 'rgba(139,108,255,0.16)',
              fontSize: 24,
              color: '#e9e4ff',
            }}
          >
            Plano Mensal · R$ 97 / 30 dias
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>aryes-site.vercel.app</div>
            <div style={{ fontSize: 18, color: '#9a9fbd' }}>Entrega automática · Suporte no Discord</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
