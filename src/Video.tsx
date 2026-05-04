import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { TitleScene } from './components/TitleScene';
import { ArchitectureScene } from './components/ArchitectureScene';
import { HandshakeScene } from './components/HandshakeScene';
import { PrimitivesScene } from './components/PrimitivesScene';
import { ToolsDetailScene } from './components/ToolsDetailScene';
import { ResourcesDetailScene } from './components/ResourcesDetailScene';
import { PromptsDetailScene } from './components/PromptsDetailScene';
import { parseTimeToFrames } from './utils/time';

// Regex for "mm:ss" or just "ss" (integers or decimals)
const timeFormat = z.string().regex(/^(\d+(\.\d+)?|\d+:\d+(\.\d+)?)$/, {
  message: "Use 'mm:ss' or seconds (e.g. '01:30', '90', '2.5')",
});

export const mySchema = z.object({
  titleText: z.string(),
  subtitleText: z.string(),
  
  // Sequence Durations
  durationSeq1: timeFormat,
  durationSeq2: timeFormat,
  durationSeq3: timeFormat,
  durationSeq4: timeFormat,
  durationSeq5: timeFormat,
  durationSeq6: timeFormat,
  durationSeq7: timeFormat,

  // Sequence 1: Title
  seq1_TitleDelay: timeFormat,
  seq1_SubtitleDelay: timeFormat,
  seq1_FooterDelay: timeFormat,

  // Sequence 2: Architecture
  seq2_ClientDelay: timeFormat,
  seq2_ServerDelay: timeFormat,
  seq2_ConnectionDelay: timeFormat,

  // Sequence 3: Handshake
  seq3_Msg1Delay: timeFormat,
  seq3_Msg2Delay: timeFormat,
  seq3_Msg3Delay: timeFormat,

  // Sequence 4: Primitives
  seq4_Card1Delay: timeFormat,
  seq4_Card2Delay: timeFormat,
  seq4_Card3Delay: timeFormat,
  seq4_ExamplesDelay: timeFormat,

  // Sequence 5: Tools Detail
  seq5_NameDelay: timeFormat,
  seq5_DescDelay: timeFormat,
  seq5_SchemaDelay: timeFormat,

  // Sequence 6: Resources Detail
  seq6_DefDelay: timeFormat,
  seq6_ContentDelay: timeFormat,

  // Sequence 7: Prompts Detail
  seq7_DefDelay: timeFormat,
  seq7_RenderDelay: timeFormat,
});

export const McpArchitectureVideo: React.FC<z.infer<typeof mySchema>> = ({
  titleText,
  subtitleText,
  durationSeq1, durationSeq2, durationSeq3, durationSeq4, durationSeq5, durationSeq6, durationSeq7,
  seq1_TitleDelay, seq1_SubtitleDelay, seq1_FooterDelay,
  seq2_ClientDelay, seq2_ServerDelay, seq2_ConnectionDelay,
  seq3_Msg1Delay, seq3_Msg2Delay, seq3_Msg3Delay,
  seq4_Card1Delay, seq4_Card2Delay, seq4_Card3Delay, seq4_ExamplesDelay,
  seq5_NameDelay, seq5_DescDelay, seq5_SchemaDelay,
  seq6_DefDelay, seq6_ContentDelay,
  seq7_DefDelay, seq7_RenderDelay,
}) => {
  const { fps } = useVideoConfig();

  // Parse durations
  const d1 = parseTimeToFrames(durationSeq1, fps);
  const d2 = parseTimeToFrames(durationSeq2, fps);
  const d3 = parseTimeToFrames(durationSeq3, fps);
  const d4 = parseTimeToFrames(durationSeq4, fps);
  const d5 = parseTimeToFrames(durationSeq5, fps);
  const d6 = parseTimeToFrames(durationSeq6, fps);
  const d7 = parseTimeToFrames(durationSeq7, fps);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
      <Sequence from={0} durationInFrames={d1}>
        <TitleScene 
          title={titleText} 
          subtitle={subtitleText} 
          titleDelay={parseTimeToFrames(seq1_TitleDelay, fps)}
          subtitleDelay={parseTimeToFrames(seq1_SubtitleDelay, fps)}
          footerDelay={parseTimeToFrames(seq1_FooterDelay, fps)}
        />
      </Sequence>
      <Sequence from={d1} durationInFrames={d2}>
        <ArchitectureScene 
          clientDelay={parseTimeToFrames(seq2_ClientDelay, fps)}
          serverDelay={parseTimeToFrames(seq2_ServerDelay, fps)}
          connectionDelay={parseTimeToFrames(seq2_ConnectionDelay, fps)}
        />
      </Sequence>
      <Sequence from={d1 + d2} durationInFrames={d3}>
        <HandshakeScene 
          msg1Delay={parseTimeToFrames(seq3_Msg1Delay, fps)}
          msg2Delay={parseTimeToFrames(seq3_Msg2Delay, fps)}
          msg3Delay={parseTimeToFrames(seq3_Msg3Delay, fps)}
        />
      </Sequence>
      <Sequence from={d1 + d2 + d3} durationInFrames={d4}>
        <PrimitivesScene 
          card1Delay={parseTimeToFrames(seq4_Card1Delay, fps)}
          card2Delay={parseTimeToFrames(seq4_Card2Delay, fps)}
          card3Delay={parseTimeToFrames(seq4_Card3Delay, fps)}
          examplesDelay={parseTimeToFrames(seq4_ExamplesDelay, fps)}
        />
      </Sequence>
      
      {/* New Details Scenes */}
      <Sequence from={d1 + d2 + d3 + d4} durationInFrames={d5}>
        <ToolsDetailScene 
          nameDelay={parseTimeToFrames(seq5_NameDelay, fps)}
          descDelay={parseTimeToFrames(seq5_DescDelay, fps)}
          schemaDelay={parseTimeToFrames(seq5_SchemaDelay, fps)}
        />
      </Sequence>
      <Sequence from={d1 + d2 + d3 + d4 + d5} durationInFrames={d6}>
        <ResourcesDetailScene 
          defDelay={parseTimeToFrames(seq6_DefDelay, fps)}
          contentDelay={parseTimeToFrames(seq6_ContentDelay, fps)}
        />
      </Sequence>
      <Sequence from={d1 + d2 + d3 + d4 + d5 + d6} durationInFrames={d7}>
        <PromptsDetailScene 
          defDelay={parseTimeToFrames(seq7_DefDelay, fps)}
          renderDelay={parseTimeToFrames(seq7_RenderDelay, fps)}
        />
      </Sequence>
    </AbsoluteFill>
  );
};