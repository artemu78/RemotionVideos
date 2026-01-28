import { AbsoluteFill, Sequence } from 'remotion';
import { z } from 'zod';
import { TitleScene } from './components/TitleScene';
import { ArchitectureScene } from './components/ArchitectureScene';
import { HandshakeScene } from './components/HandshakeScene';
import { PrimitivesScene } from './components/PrimitivesScene';
import { ToolsDetailScene } from './components/ToolsDetailScene';
import { ResourcesDetailScene } from './components/ResourcesDetailScene';
import { PromptsDetailScene } from './components/PromptsDetailScene';

export const mySchema = z.object({
  titleText: z.string(),
  subtitleText: z.string(),
  durationSeq1: z.number().min(30),
  durationSeq2: z.number().min(30),
  durationSeq3: z.number().min(30),
  durationSeq4: z.number().min(30),
  durationSeq5: z.number().min(30),
  durationSeq6: z.number().min(30),
  durationSeq7: z.number().min(30),
});

export const McpArchitectureVideo: React.FC<z.infer<typeof mySchema>> = ({
  titleText,
  subtitleText,
  durationSeq1,
  durationSeq2,
  durationSeq3,
  durationSeq4,
  durationSeq5,
  durationSeq6,
  durationSeq7,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
      <Sequence from={0} durationInFrames={durationSeq1}>
        <TitleScene title={titleText} subtitle={subtitleText} />
      </Sequence>
      <Sequence from={durationSeq1} durationInFrames={durationSeq2}>
        <ArchitectureScene />
      </Sequence>
      <Sequence from={durationSeq1 + durationSeq2} durationInFrames={durationSeq3}>
        <HandshakeScene />
      </Sequence>
      <Sequence from={durationSeq1 + durationSeq2 + durationSeq3} durationInFrames={durationSeq4}>
        <PrimitivesScene />
      </Sequence>
      
      {/* New Details Scenes */}
      <Sequence from={durationSeq1 + durationSeq2 + durationSeq3 + durationSeq4} durationInFrames={durationSeq5}>
        <ToolsDetailScene />
      </Sequence>
      <Sequence from={durationSeq1 + durationSeq2 + durationSeq3 + durationSeq4 + durationSeq5} durationInFrames={durationSeq6}>
        <ResourcesDetailScene />
      </Sequence>
      <Sequence from={durationSeq1 + durationSeq2 + durationSeq3 + durationSeq4 + durationSeq5 + durationSeq6} durationInFrames={durationSeq7}>
        <PromptsDetailScene />
      </Sequence>
    </AbsoluteFill>
  );
};
