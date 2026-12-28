import { ImageResponse } from 'next/og';

export const alt = 'Claudia Cakes — Tortas y cupcakes personalizados en Ventanilla, Lima';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAF9F6',
        backgroundImage:
          'radial-gradient(circle at 20% 20%, rgba(230, 164, 180, 0.28), transparent 45%), radial-gradient(circle at 80% 80%, rgba(213, 4, 87, 0.14), transparent 45%)',
        padding: '60px',
        fontFamily: 'Georgia, serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          border: '2px solid rgba(213, 4, 87, 0.12)',
          boxShadow: '0 20px 60px rgba(74, 51, 45, 0.08)',
          padding: '56px 72px',
          maxWidth: '960px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '96px',
            height: '6px',
            borderRadius: '9999px',
            background: 'linear-gradient(90deg, #E6A4B4, #D50457)',
            marginBottom: '28px',
          }}
        />
        <div
          style={{
            fontSize: '68px',
            fontWeight: 700,
            color: '#D50457',
            letterSpacing: '-0.02em',
            marginBottom: '16px',
          }}
        >
          Claudia Cakes
        </div>
        <div
          style={{
            fontSize: '34px',
            color: '#4A332D',
            lineHeight: 1.35,
            marginBottom: '24px',
          }}
        >
          Tortas y cupcakes personalizados para tus momentos especiales
        </div>
        <div
          style={{
            fontSize: '24px',
            color: '#766661',
            backgroundColor: '#FDF2F6',
            padding: '10px 28px',
            borderRadius: '9999px',
          }}
        >
          Ventanilla · Lima, Perú
        </div>
      </div>
    </div>,
    { ...size },
  );
}
