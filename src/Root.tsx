import { Composition } from 'remotion';
import { McpArchitectureVideo, mySchema } from './Video';
import './style.css';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="McpArchitecture"
        component={McpArchitectureVideo}
        durationInFrames={2250} // 75 seconds
        fps={30}
        width={1920}
        height={1080}
        schema={mySchema}
        defaultProps={{
          titleText: 'Model Context Protocol',
          subtitleText: 'Архитектура',
          durationSeq1: 80,
          durationSeq2: 100,
          durationSeq3: 200,
          durationSeq4: 300,
          durationSeq5: 80,
          durationSeq6: 80,
          durationSeq7: 80,
        }}
      />
    </>
  );
};
