import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence } from 'remotion';

export const ResourcesDetailScene: React.FC<{
  defDelay: number;
  contentDelay: number;
}> = ({ defDelay, contentDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const headerOpacity = interpolate(frame, [0, 20], [0, 1]);
  
  const defSlide = spring({ frame: frame - defDelay, fps, config: { damping: 15 } });
  const defY = interpolate(defSlide, [0, 1], [50, 0]);
  const defOpacity = interpolate(frame, [defDelay, defDelay + 20], [0, 1]);

  const contentSlide = spring({ frame: frame - contentDelay, fps, config: { damping: 15 } });
  const contentY = interpolate(contentSlide, [0, 1], [50, 0]);
  const contentOpacity = interpolate(frame, [contentDelay, contentDelay + 20], [0, 1]);

  return (
    <AbsoluteFill style={{ padding: 60 }}>
        {/* Header */}
        <div style={{ opacity: headerOpacity, display: 'flex', alignItems: 'center', marginBottom: 40 }}>
            <span style={{ fontSize: 80, marginRight: 30 }}>📦</span>
            <div>
                <h2 style={{ fontSize: 60, color: '#a371f7', margin: 0 }}>Resources: Контекст Данных</h2>
                <p style={{ fontSize: 28, color: '#8b949e', margin: '10px 0 0 0', lineHeight: 1.4 }}>
                    Прямой доступ к данным по URI (Read-only).<br/>
                    Это "файловая система" для модели.
                </p>
            </div>
        </div>

        {/* 1. Definition Block */}
        <div style={{ 
            transform: `translateY(${defY}px)`, 
            opacity: defOpacity,
            marginBottom: 30 
        }}>
            <div style={{ fontSize: 24, color: '#a371f7', marginBottom: 10, fontWeight: 'bold' }}>1. Определение (List Resources)</div>
            <div style={{
                backgroundColor: '#161b22',
                border: '1px solid #30363d',
                borderRadius: 16,
                padding: 30,
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 24, color: '#c9d1d9' }}>
                    <span style={{ color: '#ff7b72' }}>name</span>: "Application Logs"<br/>
                    <span style={{ color: '#ff7b72' }}>uri</span>: "file:///logs/app.log"<br/>
                    <span style={{ color: '#ff7b72' }}>mimeType</span>: "text/plain"
                </div>
            </div>
        </div>

        {/* 2. Content Block */}
        <div style={{ 
            transform: `translateY(${contentY}px)`, 
            opacity: contentOpacity 
        }}>
             <div style={{ fontSize: 24, color: '#7ee787', marginBottom: 10, fontWeight: 'bold' }}>2. Чтение (Read Resource)</div>
             <div style={{
                backgroundColor: '#0d1117', // Darker background for "terminal" feel
                border: '1px solid #30363d',
                borderLeft: '6px solid #7ee787',
                borderRadius: 12,
                padding: 30,
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 22, color: '#8b949e', lineHeight: 1.5 }}>
                    <span style={{ color: '#79c0ff' }}>[INFO]</span> Server started at port 8080<br/>
                    <span style={{ color: '#79c0ff' }}>[INFO]</span> Connected to Database<br/>
                    <span style={{ color: '#ffa657' }}>[WARN]</span> Slow query detected (150ms)<br/>
                    <span style={{ color: '#ff7b72' }}>[ERROR]</span> Connection timeout: retrying...
                </div>
            </div>
            
            <div style={{ marginTop: 20, fontSize: 22, color: '#79c0ff', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: 26, marginRight: 10 }}>💡</span>
                Модель получает полный контент ресурса в контекст разговора.
            </div>
        </div>
    </AbsoluteFill>
  );
};
