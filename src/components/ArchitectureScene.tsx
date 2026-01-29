import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const Box: React.FC<{ 
  title: string; 
  description: string;
  example: string;
  color: string; 
  x: number; 
  y: number; 
  delay: number 
}> = ({
  title,
  description,
  example,
  color,
  x,
  y,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12 },
  });

  const scale = interpolate(spr, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: 500, // Enlarged width
        height: 350, // Enlarged height
        backgroundColor: '#161b22',
        border: `4px solid ${color}`,
        borderRadius: 24,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        transform: `scale(${scale})`,
        boxShadow: `0 0 30px ${color}40`,
        zIndex: 10,
      }}
    >
      {/* Header & Description */}
      <div style={{ padding: 32, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontSize: 40, fontWeight: 'bold', color: 'white', marginBottom: 16 }}>{title}</div>
        <div style={{ fontSize: 24, color: '#c9d1d9', lineHeight: 1.4 }}>{description}</div>
      </div>

      {/* Example Section (Visually Separated) */}
      <div style={{ 
          backgroundColor: `${color}20`, // low opacity background of the main color
          padding: '20px 32px',
          borderTop: `1px solid ${color}40`,
      }}>
          <div style={{ fontSize: 18, color: color, fontWeight: 'bold', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 }}>Например</div>
          <div style={{ fontSize: 22, color: 'white', fontFamily: 'JetBrains Mono' }}>{example}</div>
      </div>
    </div>
  );
};

const Connection: React.FC<{ startX: number; endX: number; y: number; label: string; delay: number }> = ({ startX, endX, y, label, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateRight: 'clamp' });
    const width = interpolate(frame, [delay, delay + 20], [0, endX - startX], { extrapolateRight: 'clamp' });

    return (
        <div style={{ position: 'absolute', left: startX, top: y, opacity }}>
            <div style={{
                width: width,
                height: 4,
                backgroundColor: '#8b949e',
                position: 'relative'
            }}>
                 <div style={{
                    position: 'absolute',
                    top: -50,
                    left: 0,
                    width: '100%',
                    textAlign: 'center',
                    color: '#8b949e',
                    fontSize: 40,
                    fontFamily: 'JetBrains Mono'
                }}>{label}</div>
            </div>
        </div>
    )
}

export const ArchitectureScene: React.FC<{
  clientDelay: number;
  serverDelay: number;
  connectionDelay: number;
}> = ({ clientDelay, serverDelay, connectionDelay }) => {
  return (
    <AbsoluteFill>
        <h2 style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', color: 'white', fontSize: 48 }}>Компоненты (Components)</h2>

        {/* MCP Client */}
        <Box 
            title="MCP Client" 
            description="Приложение, с которым работает пользователь. Инициирует подключения." 
            example="Claude Desktop, Cursor IDE, Claude CLI, Gemini CLI, VS Code"
            color="#79c0ff" 
            x={250} 
            y={350} 
            delay={clientDelay} 
        />

        {/* MCP Server */}
        <Box 
            title="MCP Server" 
            description="Адаптер к данным. Предоставляет контекст и инструменты по запросу." 
            example="AWS MCP, Figma MCP, GitHub MCP"
            color="#7ee787" 
            x={1170} 
            y={350} 
            delay={serverDelay} 
        />

        {/* Connection: Starts at Client Right (250 + 500 = 750) -> Ends at Server Left (1170) */}
        <Connection startX={750} endX={1170} y={525} label="Transport (STDIO/HTTP)" delay={connectionDelay} />

    </AbsoluteFill>
  );
};