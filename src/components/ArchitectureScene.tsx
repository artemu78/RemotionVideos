import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const Box: React.FC<{ title: string; subtitle?: string; color: string; x: number; y: number; delay: number }> = ({
  title,
  subtitle,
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
        width: 350,
        height: 200,
        backgroundColor: '#161b22',
        border: `4px solid ${color}`,
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        transform: `scale(${scale})`,
        boxShadow: `0 0 20px ${color}40`,
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 32, fontWeight: 'bold', color: 'white', textAlign: 'center', padding: '0 10px' }}>{title}</div>
      {subtitle && <div style={{ fontSize: 20, color: '#8b949e', marginTop: 8, textAlign: 'center' }}>{subtitle}</div>}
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
                    top: -40,
                    left: 0,
                    width: '100%',
                    textAlign: 'center',
                    color: '#8b949e',
                    fontSize: 24,
                    fontFamily: 'JetBrains Mono'
                }}>{label}</div>
            </div>
        </div>
    )
}

export const ArchitectureScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
        <h2 style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', color: 'white', fontSize: 48 }}>Компоненты (Components)</h2>

        {/* Updated Layout: MCP Client (Merged) -> MCP Server */}
        
        {/* Merged Client: Left. Center y=400 */}
        <Box 
            title="MCP Client" 
            subtitle="Host App + SDK (Claude, Desktop, IDE...)" 
            color="#79c0ff" 
            x={400} 
            y={400} 
            delay={0} 
        />

        {/* Server: Right. */}
        <Box 
            title="MCP Server" 
            subtitle="Provides Context" 
            color="#7ee787" 
            x={1170} 
            y={400} 
            delay={20} 
        />

        {/* Single Connection between Merged Client and Server */}
        <Connection startX={750} endX={1170} y={500} label="Transport (STDIO/HTTP)" delay={50} />

    </AbsoluteFill>
  );
};