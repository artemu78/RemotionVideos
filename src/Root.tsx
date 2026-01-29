import { Composition } from 'remotion';
import { McpArchitectureVideo, mySchema } from './Video';
import { AgentMentalModel, agentSchema } from './components/AgentScenes/AgentVideo';
import './style.css';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="McpArchitecture"
        component={McpArchitectureVideo}
        durationInFrames={4200} // ~140 seconds
        fps={30}
        width={1920}
        height={1080}
        schema={mySchema}
        defaultProps={{
          titleText: 'Model Context Protocol',
          subtitleText: 'Архитектура',
          durationSeq1: '03',
          durationSeq2: '33',
          durationSeq3: '22',
          durationSeq4: '21',
          durationSeq5: '21',
          durationSeq6: '18',
          durationSeq7: '20',
          seq1_TitleDelay: '0',
          seq1_SubtitleDelay: '00.66',
          seq1_FooterDelay: '01.33',
          seq2_ClientDelay: '03',
          seq2_ServerDelay: '11',
          seq2_ConnectionDelay: '22',
          seq3_Msg1Delay: '04',
          seq3_Msg2Delay: '09',
          seq3_Msg3Delay: '17',
          seq4_Card1Delay: '02',
          seq4_Card2Delay: '08',
          seq4_Card3Delay: '14',
          seq4_ExamplesDelay: '5',
          seq5_NameDelay: '01',
          seq5_DescDelay: '06',
          seq5_SchemaDelay: '14',
          seq6_DefDelay: '01',
          seq6_ContentDelay: '04',
          seq7_DefDelay: '03',
          seq7_RenderDelay: '12',
        }}
      />
      <Composition
        id="AgentMentalModel"
        component={AgentMentalModel}
        durationInFrames={900} // 30 seconds buffer
        fps={30}
        width={1920}
        height={1080}
        schema={agentSchema}
        defaultProps={{
          language: 'en',
        }}
      />
    </>
  );
};
