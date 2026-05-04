import { Composition } from 'remotion';
import { McpArchitectureVideo, mySchema } from './Video';
import {
  AgentMentalModel,
  agentSchema,
} from './components/AgentScenes/AgentVideo';
import {
  ContextWindowVideo,
  contextWindowSchema,
} from './components/ContextWindow/ContextWindowVideo';
import {
  PromptInjectionVideo,
  promptInjectionSchema,
} from './components/PromptInjection/PromptInjectionVideo';
import { AgentHarnessVideo } from './components/AgentHarness/AgentHarnessVideo';
import './style.css';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AgentHarness"
        component={AgentHarnessVideo}
        durationInFrames={740} // ~24.6 seconds
        fps={30}
        width={1920}
        height={1080}
      />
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
        durationInFrames={1300} // ~43 seconds
        fps={30}
        width={1920}
        height={1080}
        schema={agentSchema}
        defaultProps={{
          language: 'en',
          durationDiscoveryReq: 100,
          durationDiscoveryRes: 100,
          durationReadyState: 80,
          durationUserReq: 100,
          durationReasoningReq: 80,
          durationReasoningRes: 80,
          durationExecReq: 80,
          durationExecRes: 80,
          durationResolveReq: 80,
          durationResolveThink: 60,
          durationResolveRes: 60,
        }}
      />
      <Composition
        id="ContextWindow"
        component={ContextWindowVideo}
        durationInFrames={800} // ~27 seconds
        fps={30}
        width={1920}
        height={1080}
        schema={contextWindowSchema}
        defaultProps={{
          language: 'ru' as const,
          durationTurn1: 200,
          durationTurn2: 150,
          durationTurn3: 150,
        }}
      />
      <Composition
        id="PromptInjection"
        component={PromptInjectionVideo}
        durationInFrames={1100} // ~37 seconds
        fps={30}
        width={1920}
        height={1080}
        schema={promptInjectionSchema}
        defaultProps={{
          language: 'ru' as const,
          durationIntro: 90,
          durationScene1: 200,
          durationScene2: 200,
          durationScene3: 500,
          durationOutro: 100,
        }}
      />
    </>
  );
};
