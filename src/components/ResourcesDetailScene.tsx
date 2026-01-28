import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const ResourcesDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const slideUp = spring({ frame, fps, config: { damping: 15 } });
  const y = interpolate(slideUp, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117', padding: 60 }}>
        <div style={{ opacity, transform: `translateY(${y}px)` }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
                <span style={{ fontSize: 80, marginRight: 30 }}>📦</span>
                <div>
                    <h2 style={{ fontSize: 60, color: '#a371f7', margin: 0 }}>Resources (Ресурсы)</h2>
                    <p style={{ fontSize: 30, color: '#8b949e', margin: '10px 0 0 0' }}>
                        Данные, которые сервер предоставляет модели (Read-only data context).
                    </p>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
                <div style={{
                    backgroundColor: '#161b22',
                    padding: 30,
                    borderRadius: 12,
                    borderLeft: '8px solid #a371f7'
                }}>
                    <div style={{ fontSize: 24, color: '#8b949e', marginBottom: 10 }}>URI Template</div>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 32, color: '#c9d1d9' }}>
                        file:///logs/app.log
                    </div>
                </div>

                <div style={{
                    backgroundColor: '#161b22',
                    padding: 30,
                    borderRadius: 12,
                    borderLeft: '8px solid #a371f7'
                }}>
                    <div style={{ fontSize: 24, color: '#8b949e', marginBottom: 10 }}>Content (MIME type: text/plain)</div>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 28, color: '#7ee787' }}>
                        [INFO] Server started at 8080<br/>
                        [ERROR] Connection timeout...
                    </div>
                </div>
            </div>

             <div style={{ marginTop: 40, fontSize: 28, color: '#79c0ff' }}>
                Examples: File contents, System metrics, Code repositories.
            </div>
        </div>
    </AbsoluteFill>
  );
};
