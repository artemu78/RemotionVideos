import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

const ExampleLine: React.FC<{ text: string; delay: number; color: string; }> = ({ text, delay, color }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const spr = spring({
		frame: frame - delay,
		fps,
		config: {
			damping: 200,
			stiffness: 250,
		},
	});

	const opacity = spr;
	const translateY = interpolate(spr, [0, 1], [20, 0]);

	return (
		<div style={{ 
			fontSize: 19, 
			color: '#e6edf3', 
			fontFamily: 'JetBrains Mono', 
			display: 'flex', 
			alignItems: 'flex-start', 
			lineHeight: 1.5,
			opacity,
			transform: `translateY(${translateY}px)`
		}}>
			<span style={{ marginRight: 12, color: color, marginTop: 4 }}>●</span>
			<span>{text}</span>
		</div>
	)
}

const Card: React.FC<{
  title: string;
  desc: string;
  examples: string[];
  icon: string;
  color: string;
  index: number;
  examplesStartDelay: number;
}> = ({ title, desc, examples, icon, color, index, examplesStartDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEntranceDelay = index * 20;
  
  const spr = spring({
    frame: frame - cardEntranceDelay,
    fps,
    config: { damping: 14 },
  });

  const yOffset = (1 - spr) * 100;

  return (
    <div
      style={{
        width: 550,
        height: 650,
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
              <ExampleLine 
                key={i} 
                text={ex} 
                color={color}
                delay={examplesStartDelay + i * 15} // Stagger each line by 15 frames
              />
          ))}
      </div>
    </div>
  );
};

export const PrimitivesScene: React.FC = () => {
  const examplesStartFrame = 90; // Start animations after cards have appeared
  const durationPerCard = 50; // Total animation time for one card's examples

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
            examplesStartDelay={examplesStartFrame}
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
            examplesStartDelay={examplesStartFrame + durationPerCard}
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
            examplesStartDelay={examplesStartFrame + durationPerCard * 2}
          />
      </div>
    </AbsoluteFill>
  );
};