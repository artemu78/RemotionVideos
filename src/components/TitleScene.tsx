import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';
import mcpLogo from '../assets/mcp_logo.jpeg';

export const TitleScene: React.FC<{ 
  title: string; 
  subtitle: string;
  titleDelay: number;
  subtitleDelay: number;
  footerDelay: number;
}> = ({ title, subtitle, titleDelay, subtitleDelay, footerDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - titleDelay,
    fps,
    config: {
      damping: 200,
    },
  });

  const opacity = interpolate(frame, [titleDelay, titleDelay + 20], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  
  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        backgroundBlendMode: "multiply",
        backgroundImage: `url(${mcpLogo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >

      {/* Content Layer */}
      <div style={{ zIndex: 1, textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '100px',
            fontWeight: 900,
            color: '#58a6ff',
            opacity,
            transform: `scale(${scale})`,
            margin: 0,
            textShadow: '0px 0px 30px',
          }}
        >
          {title}
        </h1>
        <h2
          style={{
            fontSize: '60px',
            color: '#c9d1d9',
            opacity: interpolate(frame, [subtitleDelay, subtitleDelay + 20], [0, 1]),
            marginTop: '20px',
            textShadow: '0 0 15px rgba(0,0,0,0.8)',
          }}
        >
          {subtitle}
        </h2>
      </div>
    </AbsoluteFill>
  );
};