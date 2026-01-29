import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const HighlightBox: React.FC<{
  top: number;
  height: number;
  text: string;
  isVisible: boolean;
  color: string;
}> = ({ top, height, text, isVisible, color }) => {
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

export const ToolsDetailScene: React.FC<{
  nameDelay: number;
  descDelay: number;
  schemaDelay: number;
}> = ({ nameDelay, descDelay, schemaDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const slideUp = spring({ frame, fps, config: { damping: 15 } });
  const y = interpolate(slideUp, [0, 1], [50, 0]);

  // Code layout constants
  const lineHeight = 34; // approx for 22px mono font with 1.5 line-height
  const codePadding = 40;

  // Highlight Logic
  const showName = frame >= nameDelay && frame < descDelay;
  const showDesc = frame >= descDelay && frame < schemaDelay;
  const showSchema = frame >= schemaDelay;

  // Calculate opacities for smoother transitions
  const nameOpacity = interpolate(frame, [nameDelay, nameDelay + 10, descDelay - 10, descDelay], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
  const descOpacity = interpolate(frame, [descDelay, descDelay + 10, schemaDelay - 10, schemaDelay], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
  const schemaOpacity = interpolate(frame, [schemaDelay, schemaDelay + 10], [0, 1], { extrapolateRight: 'clamp' });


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
