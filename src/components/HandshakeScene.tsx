import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

const Message: React.FC<{
  title: string;
  description: string;
  direction: 'right' | 'left';
  startTime: number;
  y: number;
}> = ({ title, description, direction, startTime, y }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startTime, startTime + 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const startX = direction === 'right' ? 500 : 1400;
  const endX = direction === 'right' ? 1400 : 500;
  
  const currentX = interpolate(progress, [0, 1], [startX, endX]);
  const opacity = interpolate(frame, [startTime, startTime + 10], [0, 1]);

  if (frame < startTime) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: y,
        left: currentX,
        transform: 'translate(-50%, -50%)',
        backgroundColor: direction === 'right' ? '#1f6feb' : '#238636',
        padding: '24px 40px',
        borderRadius: 24,
        color: 'white',
        width: 600,
        opacity,
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }}
    >
      <div style={{ fontSize: 32, fontWeight: 'bold', fontFamily: 'JetBrains Mono' }}>{title}</div>
      <div style={{ fontSize: 22, opacity: 0.9, lineHeight: 1.4 }}>{description}</div>
    </div>
  );
};

export const HandshakeScene: React.FC<{
  msg1Delay: number;
  msg2Delay: number;
  msg3Delay: number;
}> = ({ msg1Delay, msg2Delay, msg3Delay }) => {
  return (
    <AbsoluteFill>
      <h2 style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', color: 'white', fontSize: 48 }}>Lifecycle Handshake</h2>
      
      {/* Client Column */}
      <div style={{ position: 'absolute', left: 400, top: 200, bottom: 100, width: 4, backgroundColor: '#79c0ff' }}>
        <div style={{ position: 'absolute', top: -60, left: -100, width: 200, textAlign: 'center', color: '#79c0ff', fontSize: 32, fontWeight: 'bold' }}>MCP Client</div>
      </div>

      {/* Server Column */}
      <div style={{ position: 'absolute', right: 400, top: 200, bottom: 100, width: 4, backgroundColor: '#7ee787' }}>
        <div style={{ position: 'absolute', top: -60, right: -100, width: 200, textAlign: 'center', color: '#7ee787', fontSize: 32, fontWeight: 'bold' }}>MCP Server</div>
      </div>

      {/* Messages */}
      <Message 
        title="initialize" 
        description="Привет! Давай договоримся: я использую протокол v1.0, вот мои возможности (capabilities)." 
        direction="right" 
        startTime={msg1Delay} 
        y={300} 
      />
      <Message 
        title="result" 
        description="Принято! Я тоже на v1.0. А вот мои инструменты, ресурсы и промпты, которые ты можешь использовать." 
        direction="left" 
        startTime={msg2Delay} 
        y={480} 
      />
      <Message 
        title="initialized" 
        description="Отлично, связь установлена. Начинаю работу с твоими данными!" 
        direction="right" 
        startTime={msg3Delay} 
        y={660} 
      />

      <div style={{
          position: 'absolute',
          bottom: 100,
          width: '100%',
          textAlign: 'center',
          color: '#8b949e',
          fontSize: 24,
          opacity: 0.8
      }}>
          Negotiation via JSON-RPC 2.0
      </div>
    </AbsoluteFill>
  );
};
