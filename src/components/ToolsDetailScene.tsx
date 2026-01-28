import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence } from 'remotion';

const TypewriterText: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const charsShown = Math.floor((frame - delay) / 1.5); // Speed of typing
  const textToShow = text.slice(0, Math.max(0, charsShown));
  
  return <>{textToShow}</>;
};

const LoadingDots: React.FC = () => {
  const frame = useCurrentFrame();
  
  const dot1 = Math.sin(frame / 5) * 10;
  const dot2 = Math.sin((frame / 5) + 1) * 10;
  const dot3 = Math.sin((frame / 5) + 2) * 10;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', gap: 10 }}>
        <div style={{ width: 10, height: 10, backgroundColor: '#c9d1d9', borderRadius: '50%', transform: `translateY(${dot1}px)` }} />
        <div style={{ width: 10, height: 10, backgroundColor: '#c9d1d9', borderRadius: '50%', transform: `translateY(${dot2}px)` }} />
        <div style={{ width: 10, height: 10, backgroundColor: '#c9d1d9', borderRadius: '50%', transform: `translateY(${dot3}px)` }} />
    </div>
  );
};

export const ToolsDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing constants
  const requestStart = 30;
  const responseStart = requestStart + 40; // Start sliding in response box
  const thinkingDuration = 60; // 2 seconds
  const typingStart = responseStart + 20 + thinkingDuration; // Slide in (20) + thinking (60)

  // Header Animation
  const headerOpacity = interpolate(frame, [0, 20], [0, 1]);
  const headerSlide = spring({ frame, fps, config: { damping: 15 } });
  const headerY = interpolate(headerSlide, [0, 1], [50, 0]);

  // Request Box Animation (Slide from Left)
  const reqSlide = spring({ frame: frame - requestStart, fps, config: { damping: 14 } });
  const reqX = interpolate(reqSlide, [0, 1], [-1500, 60]); // Slide to 60px padding

  // Response Box Animation (Slide from Right)
  const resSlide = spring({ frame: frame - responseStart, fps, config: { damping: 14 } });
  const resX = interpolate(resSlide, [0, 1], [2000, 1920 - 60 - (1920 * 0.75)]); // Slide to right side padding

  const requestJson = `{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {
    "name": "get_weather",
    "arguments": {
      "city": "Moscow",
      "date": "2026-01-28"
    }
  },
  "id": 1
}`;

  const responseJson = `{
  "jsonrpc": "2.0",
  "result": {
    "content": [{
      "type": "text",
      "text": "Temp: -5°C, Snowing"
    }],
    "isError": false
  },
  "id": 1
}`;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117', padding: 0 }}>
        {/* Header Section */}
        <div style={{ 
            opacity: headerOpacity, 
            transform: `translateY(${headerY}px)`, 
            padding: '40px 60px',
            display: 'flex', 
            alignItems: 'center' 
        }}>
            <span style={{ fontSize: 80, marginRight: 30 }}>🛠️</span>
            <div>
                <h2 style={{ fontSize: 60, color: '#d29922', margin: 0 }}>Tools: Execution Flow</h2>
            </div>
        </div>

        {/* Request Box */}
        <div style={{
            position: 'absolute',
            top: 200,
            left: reqX,
            width: '75%',
            backgroundColor: '#161b22',
            border: '2px solid #79c0ff',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}>
             <div style={{ 
                 backgroundColor: '#79c0ff30', 
                 padding: '10px 20px', 
                 color: '#79c0ff', 
                 fontWeight: 'bold', 
                 borderBottom: '1px solid #79c0ff50' 
            }}>
                MCP Client Request
            </div>
            <div style={{ padding: 20, fontFamily: 'JetBrains Mono', fontSize: 24, color: '#c9d1d9', whiteSpace: 'pre' }}>
                {requestJson}
            </div>
        </div>

        {/* Response Box */}
        <div style={{
            position: 'absolute',
            top: 550, // Below the request box
            left: resX,
            width: '75%',
            backgroundColor: '#161b22',
            border: '2px solid #7ee787',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}>
             <div style={{ 
                 backgroundColor: '#7ee78730', 
                 padding: '10px 20px', 
                 color: '#7ee787', 
                 fontWeight: 'bold', 
                 borderBottom: '1px solid #7ee78750' 
            }}>
                MCP Server Response
            </div>
            <div style={{ padding: 20, fontFamily: 'JetBrains Mono', fontSize: 24, color: '#c9d1d9', whiteSpace: 'pre', minHeight: 250 }}>
                {frame > typingStart ? (
                    <TypewriterText text={responseJson} delay={typingStart} />
                ) : (
                    <LoadingDots />
                )}
            </div>
        </div>
    </AbsoluteFill>
  );
};