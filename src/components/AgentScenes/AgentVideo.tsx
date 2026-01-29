import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { Node } from './Node';
import { Flow } from './Flow';
import { XRay } from './XRay';

export const agentSchema = z.object({
  language: z.enum(['en', 'ru']),
});

const TRANSLATIONS = {
  en: {
    title: 'MCP Agent Workflow',
    subtitle: 'The Orchestration Loop',
    user: 'User',
    agent: 'Agent',
    model: 'Model (LLM)',
    mcp: 'MCP Server',
    listTools: 'List Tools?',
    toolsSpec: 'Tools Spec',
    checkWeather: 'Scan for Secrets',
    msgHistoryTools: 'Msg + History + Tools',
    callWeather: 'Call: scan_secrets()',
    execWeather: 'Exec: scan_secrets',
    resultWeather: 'Found: AWS Key',
    resultValue: 'Result: 1 Issue',
    answer: "Revoke AWS Key...",
  },
  ru: {
    title: 'Работа MCP Агента',
    subtitle: 'Цикл Оркестрации',
    user: 'Пользователь',
    agent: 'Агент',
    model: 'Модель (LLM)',
    mcp: 'MCP Сервер',
    listTools: 'Список инструм.?',
    toolsSpec: 'Спецификация',
    checkWeather: 'Поиск секретов',
    msgHistoryTools: 'Сообщ + История',
    callWeather: 'Вызов: scan_secrets()',
    execWeather: 'Вып.: scan_secrets',
    resultWeather: 'Найден AWS ключ',
    resultValue: 'Рез-т: 1 угроза',
    answer: 'Отозвать ключ...',
  },
};

const JSON_SNIPPETS = {
    userReq: `User Input:\n"Check my project for\n committed API keys\n or secrets."`,
    listTools: `{\n  "jsonrpc": "2.0",\n  "method": "tools/list",\n  "id": 1\n}`,
    toolsSpec: `{\n  "result": {\n    "tools": [{\n      "name": "scan_secrets",\n      "desc": "Scans code for..."\n    }]\n  }\n}`,
    exec: `{\n  "method": "tools/call",\n  "params": {\n    "name": "scan_secrets",\n    "args": { "path": "." }\n  }\n}`,
    result: `{\n  "result": {\n    "content": [{\n      "type": "text",\n      "text": "CRITICAL: AWS Key found"\n    }]\n  }\n}`
};

export const AgentMentalModel: React.FC<z.infer<typeof agentSchema>> = ({ language }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const t = TRANSLATIONS[language];

    const NODES = {
        USER: { x: 400, y: 800, color: '#f0f6fc', title: t.user, icon: '👤' },
        AGENT: { x: 960, y: 800, color: '#e3b341', title: t.agent, icon: '🤖' },
        MODEL: { x: 960, y: 250, color: '#79c0ff', title: t.model, icon: '🧠' },
        MCP: { x: 1520, y: 800, color: '#7ee787', title: t.mcp, icon: '🛠️' },
    };

    // Helper to calculate progress for a flow between startFrame and endFrame
    const getProgress = (startFrame: number, duration: number) => {
        return interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        });
    };

    // --- Timeline ---
    // 0-60: Intro (Nodes appear)
    // Scene 2: Discovery (Agent checks MCP) - happening early or pre-configured
    // Let's say Agent checks MCP at t=90
    const flowCheckMCP = getProgress(90, 40); // Agent -> MCP
    const flowToolsList = getProgress(130, 40); // MCP -> Agent

    // Scene 3: User Request (Slower: 90 frames)
    const flowUserReq = getProgress(200, 90); // User -> Agent

    // Scene 4: Context Assembly (Shifted +40)
    const flowContext = getProgress(320, 50); // Agent -> Model

    // Scene 5: Tool Call Request (Shifted +40)
    const flowToolCall = getProgress(400, 50); // Model -> Agent

    // Scene 6: Execution (Shifted +40)
    const flowExec = getProgress(480, 50); // Agent -> MCP

    // Scene 7: Result (Shifted +40)
    const flowResult = getProgress(560, 50); // MCP -> Agent

    // Scene 8: Updated Context (Shifted +40)
    const flowUpdate = getProgress(640, 50); // Agent -> Model

    // Scene 9: Final Answer (Shifted +40)
    const flowAnswerRaw = getProgress(720, 50); // Model -> Agent
    const flowDeliver = getProgress(770, 50); // Agent -> User


    return (
        <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
            {/* Title */}
            <div style={{ position: 'absolute', top: 50, width: '100%', textAlign: 'center', opacity: interpolate(frame, [0, 30], [0, 1]) }}>
                <h1 style={{ color: 'white', fontSize: 60, fontFamily: 'Inter', margin: 0 }}>{t.title}</h1>
                <p style={{ color: '#8b949e', fontSize: 30, marginTop: 10 }}>{t.subtitle}</p>
            </div>

            {/* Nodes */}
            <Node {...NODES.USER} delay={10} />
            <Node {...NODES.AGENT} delay={20} width={250} height={250} />
            <Node {...NODES.MODEL} delay={30} />
            <Node {...NODES.MCP} delay={40} />

            {/* Flows */}
            
            {/* 1. Discovery */}
            <Flow start={NODES.AGENT} end={NODES.MCP} color={NODES.AGENT.color} progress={flowCheckMCP} label={t.listTools} />
            <XRay x={1240} y={700} code={JSON_SNIPPETS.listTools} progress={flowCheckMCP} direction="right" />

            <Flow start={NODES.MCP} end={NODES.AGENT} color={NODES.MCP.color} progress={flowToolsList} label={t.toolsSpec} />
            <XRay x={1240} y={700} code={JSON_SNIPPETS.toolsSpec} progress={flowToolsList} direction="left" />

            {/* 2. User Request (New X-Ray) */}
            <Flow start={NODES.USER} end={NODES.AGENT} color={NODES.USER.color} progress={flowUserReq} label={t.checkWeather} />
            <XRay x={680} y={700} code={JSON_SNIPPETS.userReq} progress={flowUserReq} direction="right" />

            {/* 3. Context to Model */}
            <Flow start={NODES.AGENT} end={NODES.MODEL} color={NODES.AGENT.color} progress={flowContext} label={t.msgHistoryTools} />

            {/* 4. Tool Call Request */}
            <Flow start={NODES.MODEL} end={NODES.AGENT} color={NODES.MODEL.color} progress={flowToolCall} label={t.callWeather} />

            {/* 5. Execution */}
            <Flow start={NODES.AGENT} end={NODES.MCP} color={NODES.AGENT.color} progress={flowExec} label={t.execWeather} />
            <XRay x={1240} y={700} code={JSON_SNIPPETS.exec} progress={flowExec} direction="right" />

            {/* 6. Result */}
            <Flow start={NODES.MCP} end={NODES.AGENT} color={NODES.MCP.color} progress={flowResult} label={t.resultWeather} />
            <XRay x={1240} y={700} code={JSON_SNIPPETS.result} progress={flowResult} direction="left" />

            {/* 7. Update Model */}
            <Flow start={NODES.AGENT} end={NODES.MODEL} color={NODES.AGENT.color} progress={flowUpdate} label={t.resultValue} />

            {/* 8. Final Answer */}
            <Flow start={NODES.MODEL} end={NODES.AGENT} color={NODES.MODEL.color} progress={flowAnswerRaw} label={t.answer} />
            <Flow start={NODES.AGENT} end={NODES.USER} color={NODES.AGENT.color} progress={flowDeliver} label={t.answer} />

        </AbsoluteFill>
    );
};
