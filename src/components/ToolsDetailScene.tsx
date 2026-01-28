import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const HighlightBox: React.FC<{
  top: number;
  height: number;
  text: string;
  isVisible: boolean;
  color: string;
}> = ({ top, height, text, isVisible, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth fade in/out based on isVisible prop
  // We can't easily use spring transitions based on boolean in simple function component without state,
  // but we can assume the parent controls the mounting or we just control opacity based on the boolean for simplicity.
  // Ideally, we map frame ranges in parent. Here we just take opacity 0 or 1 for simplicity or simple CSS transition if we could.
  // For Remotion, let's just use simple opacity transition if we want, but "isVisible" switch is enough for hard cuts, 
  // or we can animate 'scale' in parent. 
  // Let's pass 'progress' (0 to 1) instead of boolean for better control.
  
  return (
    <div style={{
        position: 'absolute',
        top: top,
        left: 0,
        right: 0,
        height: height,
        border: `3px solid ${color}`,
        borderRadius: 8,
        backgroundColor: `${color}10`, // Low opacity fill
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
    }}>
        {/* Tooltip Popup */}
        <div style={{
            position: 'absolute',
            top: -10, // slightly above center
            right: -20,
            transform: 'translateX(100%)', // Move to the right side
            backgroundColor: '#161b22',
            border: `2px solid ${color}`,
            borderRadius: 12,
            padding: '16px 24px',
            width: 400,
            boxShadow: '0 8px 24px rgba(0,0,0,0.8)',
            zIndex: 10,
        }}>
             {/* Arrow */}
             <div style={{
                position: 'absolute',
                top: 20,
                left: -10,
                width: 0,
                height: 0,
                borderTop: '10px solid transparent',
                borderBottom: '10px solid transparent',
                borderRight: `10px solid ${color}`,
             }} />
             
            <div style={{ fontSize: 20, color: 'white', fontFamily: 'Inter, sans-serif', lineHeight: 1.4 }}>
                {text}
            </div>
        </div>
    </div>
  );
};

export const ToolsDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const slideUp = spring({ frame, fps, config: { damping: 15 } });
  const y = interpolate(slideUp, [0, 1], [50, 0]);

  // Code layout constants
  const lineHeight = 34; // approx for 22px mono font with 1.5 line-height
  const codePadding = 40;

  // Highlight Logic
  // 1. Name: Frame 80 - 150
  // 2. Desc: Frame 150 - 220
  // 3. Schema: Frame 220 - 300
  
  const showName = frame >= 80 && frame < 150;
  const showDesc = frame >= 150 && frame < 220;
  const showSchema = frame >= 220;

  // Calculate opacities for smoother transitions
  const nameOpacity = interpolate(frame, [80, 90, 140, 150], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
  const descOpacity = interpolate(frame, [150, 160, 210, 220], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
  const schemaOpacity = interpolate(frame, [220, 230], [0, 1], { extrapolateRight: 'clamp' });


  const codeLines = [
    `{`,
    `  "name": "get_weather",`,
    `  "description": "Получить погоду в городе",`,
    `  "inputSchema": {`,
    `    "type": "object",`,
    `    "properties": {`,
    `      "city": { "type": "string" },`,
    `      "unit": { "enum": ["c", "f"] }`,
    `    },`,
    `    "required": ["city"]`,
    `  }`,
    `}`
  ];

  return (
    <AbsoluteFill style={{ padding: 60 }}>
        <div style={{ opacity, transform: `translateY(${y}px)` }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 30 }}>
                <span style={{ fontSize: 80, marginRight: 30 }}>🛠️</span>
                <div>
                    <h2 style={{ fontSize: 60, color: '#d29922', margin: 0 }}>Tools: Описание Инструмента</h2>
                    <p style={{ fontSize: 28, color: '#8b949e', margin: '10px 0 0 0', lineHeight: 1.4 }}>
                        Сервер передает список инструментов (JSON).<br/>
                        Это контракт для модели.
                    </p>
                </div>
            </div>

            {/* Code Block */}
            <div style={{
                position: 'relative', // For absolute highlights
                width: 1000, // Fixed width to ensure popups fit on screen
            }}>
                <div style={{
                    backgroundColor: '#161b22',
                    border: '1px solid #30363d',
                    borderRadius: 16,
                    padding: codePadding,
                    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
                    fontFamily: 'JetBrains Mono', 
                    fontSize: 22, 
                    color: '#c9d1d9', 
                    lineHeight: `${lineHeight}px`,
                    whiteSpace: 'pre'
                }}>
                    {codeLines.map((line, i) => (
                        <div key={i}>{line}</div>
                    ))}
                </div>

                {/* Highlights Layer */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', padding: codePadding, pointerEvents: 'none' }}>
                    
                    {/* Name Highlight (Line 1) */}
                    <div style={{ opacity: nameOpacity }}>
                        <HighlightBox 
                            top={1 * lineHeight} 
                            height={lineHeight} 
                            text="Идентификатор инструмента. Виден пользователю в логах и UI приложения." 
                            isVisible={true} 
                            color="#d29922" 
                        />
                    </div>

                    {/* Description Highlight (Line 2) */}
                    <div style={{ opacity: descOpacity }}>
                        <HighlightBox 
                            top={2 * lineHeight} 
                            height={lineHeight} 
                            text="ВАЖНО: По этому описанию модель принимает решение, когда и зачем вызывать этот инструмент." 
                            isVisible={true} 
                            color="#d29922" 
                        />
                    </div>

                    {/* Schema Highlight (Lines 3-10) */}
                    <div style={{ opacity: schemaOpacity }}>
                        <HighlightBox 
                            top={3 * lineHeight} 
                            height={8 * lineHeight} 
                            text="Строгая схема параметров (JSON Schema). Модель гарантированно сформирует запрос в этом формате." 
                            isVisible={true} 
                            color="#d29922" 
                        />
                    </div>

                </div>
            </div>
        </div>
    </AbsoluteFill>
  );
};