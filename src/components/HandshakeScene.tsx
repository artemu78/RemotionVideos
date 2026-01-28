import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

const Message: React.FC<{
  text: string;
  direction: 'right' | 'left';
  startTime: number;
  y: number;
}> = ({ text, direction, startTime, y }) => {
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
        padding: '16px 32px',
        borderRadius: 24,
        color: 'white',
        fontSize: 28,
        fontFamily: 'JetBrains Mono',
        opacity,
        boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
        zIndex: 100,
      }}
    >
      {text}
    </div>
  );
};

export const HandshakeScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
      <h2 style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', color: 'white', fontSize: 48 }}>Lifecycle Handshake</h2>
      
      {/* Client Column */}
      <div style={{ position: 'absolute', left: 400, top: 200, bottom: 100, width: 4, backgroundColor: '#79c0ff' }}>
        <div style={{ position: 'absolute', top: -60, left: -100, width: 200, textAlign: 'center', color: '#79c0ff', fontSize: 32, fontWeight: 'bold' }}>Client</div>
      </div>

      {/* Server Column */}
      <div style={{ position: 'absolute', right: 400, top: 200, bottom: 100, width: 4, backgroundColor: '#7ee787' }}>
        <div style={{ position: 'absolute', top: -60, right: -100, width: 200, textAlign: 'center', color: '#7ee787', fontSize: 32, fontWeight: 'bold' }}>Server</div>
      </div>

      {/* Messages */}
      <Message text="initialize (ver, caps)" direction="right" startTime={30} y={300} />
      <Message text="result (ver, caps)" direction="left" startTime={90} y={450} />
      <Message text="initialized" direction="right" startTime={150} y={600} />

      <div style={{
          position: 'absolute',
          bottom: 100,
          width: '100%',
          textAlign: 'center',
          color: '#8b949e',
          fontSize: 24,
          opacity: 0.8
      }}>
          JSON-RPC 2.0
      </div>
    </AbsoluteFill>
  );
};
