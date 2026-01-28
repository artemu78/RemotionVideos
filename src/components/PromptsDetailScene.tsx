import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const PromptsDetailScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 20], [0, 1]);
  const slideUp = spring({ frame, fps, config: { damping: 15 } });
  const y = interpolate(slideUp, [0, 1], [50, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117', padding: 60 }}>
        <div style={{ opacity, transform: `translateY(${y}px)` }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 40 }}>
                <span style={{ fontSize: 80, marginRight: 30 }}>💬</span>
                <div>
                    <h2 style={{ fontSize: 60, color: '#db6d28', margin: 0 }}>Prompts (Промпты)</h2>
                    <p style={{ fontSize: 30, color: '#8b949e', margin: '10px 0 0 0' }}>
                        Готовые шаблоны для взаимодействия с пользователем.
                    </p>
                </div>
            </div>

            <div style={{
                backgroundColor: '#161b22',
                borderRadius: 16,
                padding: 40,
                border: '1px solid #30363d',
                boxShadow: '0 8px 24px rgba(0,0,0,0.5)'
            }}>
                <div style={{ fontSize: 32, fontWeight: 'bold', color: '#c9d1d9', marginBottom: 20 }}>
                    Prompt: "Analyze Error"
                </div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 24, color: '#8b949e', marginBottom: 30 }}>
                    Args: &#123; error_log &#125;
                </div>
                
                <div style={{ 
                    borderTop: '1px solid #30363d', 
                    paddingTop: 20, 
                    fontFamily: 'JetBrains Mono', 
                    fontSize: 26, 
                    color: '#e3b341', 
                    lineHeight: 1.6 
                }}>
                    "Please analyze the following error log and suggest a fix:<br/>
                    <span style={{ color: '#c9d1d9' }}>&#123;&#123; error_log &#125;&#125;</span>"
                </div>
            </div>

             <div style={{ marginTop: 40, fontSize: 28, color: '#79c0ff' }}>
                Examples: Code review, Commit message generation, Explaining concepts.
            </div>
        </div>
    </AbsoluteFill>
  );
};
