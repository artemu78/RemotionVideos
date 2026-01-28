import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const ToolsDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const slideUp = spring({ frame, fps, config: { damping: 15 } });
  const y = interpolate(slideUp, [0, 1], [50, 0]);

  const code = `{
  "name": "get_weather",
  "description": "Get current weather",
  "inputSchema": {
    "type": "object",
    "properties": {
      "city": { "type": "string" }
    },
    "required": ["city"]
  }
}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117', padding: 60 }}>
        <div style={{ opacity, transform: `translateY(${y}px)` }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
                <span style={{ fontSize: 80, marginRight: 30 }}>🛠️</span>
                <div>
                    <h2 style={{ fontSize: 60, color: '#d29922', margin: 0 }}>Tools (Инструменты)</h2>
                    <p style={{ fontSize: 30, color: '#8b949e', margin: '10px 0 0 0' }}>
                        Функции, которые модель может вызывать (Model-controlled code execution).
                    </p>
                </div>
            </div>

            <div style={{
                backgroundColor: '#161b22',
                border: '1px solid #30363d',
                borderRadius: 16,
                padding: 40,
                fontFamily: 'JetBrains Mono',
                fontSize: 24,
                color: '#c9d1d9',
                whiteSpace: 'pre',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
            }}>
                {code}
            </div>

            <div style={{ marginTop: 40, fontSize: 28, color: '#79c0ff' }}>
                Examples: Database queries, API calls, File system operations.
            </div>
        </div>
    </AbsoluteFill>
  );
};
