import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Sujal Gupta, Full-Stack & DevOps Engineer in Kathmandu, Nepal';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

/** The picture shown when the site is shared on WhatsApp, LinkedIn, Facebook and so on. */
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/sujal-gupta.jpg'), 'base64');
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0b0b0a', color: '#edeae3' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64 }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 26, color: '#a3a09a' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#c8f25a', marginRight: 16 }} />
          Kathmandu, Nepal
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 148, lineHeight: 0.95, letterSpacing: -7 }}>
          <div>Sujal</div>
          <div>Gupta</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 40 }}>Full-Stack & DevOps Engineer</div>
          <div style={{ fontSize: 28, color: '#c8f25a', marginTop: 14 }}>sujalgupta.com.np</div>
        </div>
      </div>
      <img src={`data:image/jpeg;base64,${photo}`} alt="" width={460} height={630} style={{ objectFit: 'cover', objectPosition: '50% 12%' }} />
    </div>,
    size,
  );
}
