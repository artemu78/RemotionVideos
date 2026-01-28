import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';

const Card: React.FC<{
  title: string;
  desc: string;
  icon: string;
  color: string;
  index: number;
}> = ({ title, desc, icon, color, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delay = index * 20;
  
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14 },
  });

  const yOffset = (1 - spr) * 100;

  return (
    <div
      style={{
        width: 400,
        height: 500,
        backgroundColor: '#161b22',
        borderTop: `8px solid ${color}`,
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: 32,
        margin: 40,
        transform: `translateY(${yOffset}px)`,
        opacity: spr,
        boxShadow: `0 10px 30px rgba(0,0,0,0.5)`,
      }}
    >
      <div style={{ fontSize: 80, marginBottom: 20 }}>{icon}</div>
      <div style={{ fontSize: 40, fontWeight: 'bold', color: 'white', marginBottom: 16 }}>{title}</div>
      <div style={{ fontSize: 24, color: '#8b949e', textAlign: 'center', lineHeight: 1.5 }}>{desc}</div>
    </div>
  );
};

export const PrimitivesScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
      <h2 style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', color: 'white', fontSize: 48 }}>Возможности Сервера (Primitives)</h2>
      
      <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
          height: '100%',
          marginTop: 60
      }}>
          <Card 
            index={0} 
            title="Tools" 
            desc="Executable functions (API calls, File ops)" 
            icon="🛠️" 
            color="#d29922" 
          />
          <Card 
            index={1} 
            title="Resources" 
            desc="Data sources (Files, DB records)" 
            icon="📦" 
            color="#a371f7" 
          />
          <Card 
            index={2} 
            title="Prompts" 
            desc="Reusable templates for LLMs" 
            icon="💬" 
            color="#db6d28" 
          />
      </div>
    </AbsoluteFill>
  );
};
