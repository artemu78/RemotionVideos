import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';

export const TitleScene: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 200,
    },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  const bgOpacity = interpolate(frame, [0, 30], [0, 0.4]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}
    >
      <AbsoluteFill>
        <Img 
          src={staticFile('backgrounds/intro_bg.svg')} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: bgOpacity,
          }}
        />
      </AbsoluteFill>
      <div style={{ zIndex: 1, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '100px',
            fontWeight: 900,
            color: '#58a6ff',
            opacity,
            transform: `scale(${scale})`,
            margin: 0,
          }}
        >
          {title}
        </h1>
        <h2
          style={{
            fontSize: '60px',
            color: '#c9d1d9',
            opacity: interpolate(frame, [20, 40], [0, 1]),
            marginTop: '20px',
          }}
        >
          {subtitle}
        </h2>
        <div style={{
            marginTop: '40px',
            fontSize: '30px',
            color: '#8b949e',
            opacity: interpolate(frame, [40, 60], [0, 1]),
        }}>
           Bird's Eye View для Senior Developer
        </div>
      </div>
    </AbsoluteFill>
  );
};