import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const PromptsDetailScene: React.FC<{
  defDelay: number;
  renderDelay: number;
}> = ({ defDelay, renderDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const headerOpacity = interpolate(frame, [0, 20], [0, 1]);
  
  const defSlide = spring({ frame: frame - defDelay, fps, config: { damping: 15 } });
  const defY = interpolate(defSlide, [0, 1], [50, 0]);
  const defOpacity = interpolate(frame, [defDelay, defDelay + 20], [0, 1]);

  const renderSlide = spring({ frame: frame - renderDelay, fps, config: { damping: 15 } });
  const renderY = interpolate(renderSlide, [0, 1], [50, 0]);
  const renderOpacity = interpolate(frame, [renderDelay, renderDelay + 20], [0, 1]);

  return (
    <AbsoluteFill style={{ padding: 60 }}>
        {/* Header */}
        <div style={{ opacity: headerOpacity, display: 'flex', alignItems: 'center', marginBottom: 40 }}>
            <span style={{ fontSize: 80, marginRight: 30 }}>💬</span>
            <div>
                <h2 style={{ fontSize: 60, color: '#db6d28', margin: 0 }}>Prompts: Шаблоны Запросов</h2>
                <p style={{ fontSize: 28, color: '#8b949e', margin: '10px 0 0 0', lineHeight: 1.4 }}>
                    Готовые сценарии использования (Templates).<br/>
                    Помогают пользователю начать работу без ручного ввода контекста.
                </p>
            </div>
        </div>

        {/* 1. Definition Block */}
        <div style={{ 
            transform: `translateY(${defY}px)`, 
            opacity: defOpacity,
            marginBottom: 30 
        }}>
            <div style={{ fontSize: 24, color: '#db6d28', marginBottom: 10, fontWeight: 'bold' }}>1. Шаблон (List Prompts)</div>
            <div style={{
                backgroundColor: '#161b22',
                border: '1px solid #30363d',
                borderRadius: 16,
                padding: 30,
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 24, color: '#c9d1d9' }}>
                    <span style={{ color: '#ff7b72' }}>name</span>: "review_code"<br/>
                    <span style={{ color: '#ff7b72' }}>arguments</span>: [<br/>
                    &nbsp;&nbsp;&#123; name: "code", required: true &#125;<br/>
                    ]
                </div>
            </div>
        </div>

        {/* 2. Rendered Block */}
        <div style={{ 
            transform: `translateY(${renderY}px)`, 
            opacity: renderOpacity 
        }}>
             <div style={{ fontSize: 24, color: '#e3b341', marginBottom: 10, fontWeight: 'bold' }}>2. Результат (Get Prompt)</div>
             <div style={{
                backgroundColor: '#161b22',
                border: '1px solid #30363d',
                borderLeft: '6px solid #e3b341',
                borderRadius: 12,
                padding: 30,
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 22, color: '#c9d1d9', lineHeight: 1.5 }}>
                    "Пожалуйста, проведи Code Review для следующего фрагмента.<br/>
                    Ищи ошибки безопасности и проблемы с производительностью:<br/>
                    <br/>
                    <span style={{ color: '#79c0ff', fontStyle: 'italic' }}>... (вставленный код пользователя) ..."</span>
                </div>
            </div>

            <div style={{ marginTop: 20, fontSize: 22, color: '#79c0ff', display: 'flex', alignItems: 'center' }}>
                <span style={{ fontSize: 26, marginRight: 10 }}>💡</span>
                В UI клиента это может быть кнопка "Review Selection".
            </div>
        </div>
    </AbsoluteFill>
  );
};
