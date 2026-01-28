import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';

const Card: React.FC<{
  title: string;
  desc: string;
  examples: string[];
  icon: string;
  color: string;
  index: number;
}> = ({ title, desc, examples, icon, color, index }) => {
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
        width: 550, // Slightly wider for detailed text
        height: 650, // Slightly taller
        backgroundColor: '#161b22',
        borderTop: `8px solid ${color}`,
        borderRadius: 24,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        margin: 15,
        transform: `translateY(${yOffset}px)`,
        opacity: spr,
        boxShadow: `0 10px 30px rgba(0,0,0,0.5)`,
        overflow: 'hidden',
      }}
    >
      {/* Top Section */}
      <div style={{ padding: '40px 32px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: 100, marginBottom: 20 }}>{icon}</div>
        <div style={{ fontSize: 48, fontWeight: 'bold', color: 'white', marginBottom: 20 }}>{title}</div>
        <div style={{ fontSize: 26, color: '#c9d1d9', textAlign: 'center', lineHeight: 1.4 }}>{desc}</div>
      </div>

      {/* Examples Footer */}
      <div style={{ 
          backgroundColor: `${color}10`,
          padding: '28px 32px',
          borderTop: `1px solid ${color}30`,
          display: 'flex',
          flexDirection: 'column',
          gap: 16
      }}>
          <div style={{ fontSize: 18, color: color, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Detailed Examples</div>
          {examples.map((ex, i) => (
              <div key={i} style={{ fontSize: 19, color: '#e6edf3', fontFamily: 'JetBrains Mono', display: 'flex', alignItems: 'flex-start', lineHeight: 1.5 }}>
                  <span style={{ marginRight: 12, color: color, marginTop: 4 }}>●</span>
                  <span>{ex}</span>
              </div>
          ))}
      </div>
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
          marginTop: 40
      }}>
          <Card 
            index={0} 
            title="Tools" 
            desc="Функции для активных действий и вычислений." 
            examples={[
              'get_weather: Возвращает погоду. Аргументы: город (string), дата (ISO). Ответ: JSON с темп. и осадками.',
              'execute_sql: Выполняет query в БД Postgres. Аргументы: sql_query. Ответ: массив объектов с данными.'
            ]}
            icon="🛠️" 
            color="#d29922" 
          />
          <Card 
            index={1} 
            title="Resources" 
            desc="Чтение контекста и данных (Read-only)." 
            examples={[
              'file:///logs/app.log: Текстовый поток логов сервера в реальном времени для анализа ошибок.',
              'db://schema/users: Схема таблицы пользователей в формате DDL для понимания структуры данных.'
            ]}
            icon="📦" 
            color="#a371f7" 
          />
          <Card 
            index={2} 
            title="Prompts" 
            desc="Готовые шаблоны запросов для модели." 
            examples={[
              'review_code: Шаблон для ревью PR. Аргументы: diff. Инструкция: Проверь код на утечки памяти и SOLID.',
              'explain_error: Шаблон для логов. Аргументы: stack_trace. Инструкция: Объясни причину и дай фикс.'
            ]}
            icon="💬" 
            color="#db6d28" 
          />
      </div>
    </AbsoluteFill>
  );
};
