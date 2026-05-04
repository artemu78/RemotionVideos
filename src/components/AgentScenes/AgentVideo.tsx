import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { fontFamily } from '../../utils/font';
import { Node } from './Node';
import { Flow } from './Flow';
import { XRay } from './XRay';
import { StepIndicator } from './StepIndicator';
import { TypingIndicator } from './TypingIndicator';
import { InteractionDetail } from './InteractionDetail';


export const agentSchema = z.object({
  language: z.enum(['en', 'ru']),
  durationDiscoveryReq: z.number().default(100),
  durationDiscoveryRes: z.number().default(100),
  durationReadyState: z.number().default(80),
  durationUserReq: z.number().default(100),
  durationReasoningReq: z.number().default(80),
  durationReasoningRes: z.number().default(80),
  durationExecReq: z.number().default(80),
  durationExecRes: z.number().default(80),
  durationResolveReq: z.number().default(80),
  durationResolveThink: z.number().default(60),
  durationResolveRes: z.number().default(60),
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
    steps: ['Discovery', 'Request', 'Reasoning', 'Execution', 'Resolution'],
    systemReady: "✅ System Ready: Tools Loaded",
    interactions: {
        discovery_req: "Agent requests list of tools, prompts and resources from MCP Server",
        discovery_res: "MCP Server responds with list of capabilities",
        user_req: "User sends a request to the Agent",
        reasoning_req: "Agent sends User Input + History + Tools to the Model",
        reasoning_res: "Model decides to use a tool and sends instructions",
        exec_req: "Agent calls the specific Tool on the MCP Server",
        exec_res: "MCP Server executes the tool and returns the result",
        resolve_req: "Agent sends the Tool Result back to the Model",
        resolve_think: "Model processes the new information",
        resolve_res: "Agent delivers the final answer to the User"
    }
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
    msgHistoryTools: 'Сообщ + История + Инструменты',
    callWeather: 'Вызов: scan_secrets()',
    execWeather: 'Вып.: scan_secrets',
    resultWeather: 'Найден AWS ключ',
    resultValue: 'Рез-т: 1 угроза',
    answer: 'Отозвать ключ...',
    steps: ['Обнаружение', 'Запрос', 'Рассуждение', 'Выполнение', 'Решение'],
    systemReady: "✅ Система готова: Инструменты загружены",
    interactions: {
        discovery_req: "Агент запрашивает список инструментов и ресурсов у MCP Сервера",
        discovery_res: "MCP Сервер возвращает список своих возможностей",
        user_req: "Пользователь отправляет запрос Агенту",
        reasoning_req: "Агент отправляет Модели ввод + историю + инструменты",
        reasoning_res: "Модель принимает решение вызвать инструмент",
        exec_req: "Агент вызывает конкретный инструмент на MCP Сервере",
        exec_res: "MCP Сервер выполняет инструмент и возвращает данные",
        resolve_req: "Агент отправляет результат выполнения обратно Модели",
        resolve_think: "Модель обрабатывает новую информацию",
        resolve_res: "Агент передает финальный ответ пользователю"
    }
  },
};

const JSON_SNIPPETS = {
    userReq: `User Input:\n"Check my project for\n committed API keys\n or secrets."`,
    listTools: `{\n  "jsonrpc": "2.0",\n  "method": "tools/list",\n  "id": 1\n}`,
    toolsSpec: `{\n  "result": {\n    "tools": [{\n      "name": "scan_secrets",\n      "desc": "Scans code for..."\n    }]\n  }\n}`,
    exec: `{\n  "method": "tools/call",\n  "params": {\n    "name": "scan_secrets",\n    "args": { "path": "." }\n  }\n}`,
    result: `{\n  "result": {\n    "content": [{\n      "type": "text",\n      "text": "CRITICAL: AWS Key found"\n    }]\n  }\n}`
};

export const AgentMentalModel: React.FC<z.infer<typeof agentSchema>> = ({ 
    language = 'en',
    durationDiscoveryReq = 100,
    durationDiscoveryRes = 100,
    durationReadyState = 80,
    durationUserReq = 100,
    durationReasoningReq = 80,
    durationReasoningRes = 80,
    durationExecReq = 80,
    durationExecRes = 80,
    durationResolveReq = 80,
    durationResolveThink = 60,
    durationResolveRes = 60
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const t = TRANSLATIONS[language];

    // Shifted all nodes +200px to the right
    const NODES = {
        USER: { x: 600, y: 800, color: '#f0f6fc', title: t.user, icon: '👤' },
        AGENT: { x: 1160, y: 800, color: '#e3b341', title: t.agent, icon: '🤖' },
        MODEL: { x: 1160, y: 250, color: '#79c0ff', title: t.model, icon: '🧠' },
        MCP: { x: 1720, y: 800, color: '#7ee787', title: t.mcp, icon: '🛠️' },
    };

    // Helper to calculate progress for a flow between startFrame and endFrame
    const getProgress = (startFrame: number, duration: number) => {
        return interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        });
    };

    // --- Dynamic Timeline Calculation ---
    let currentTime = 70; // Initial delay
    const GAP = 20; // Standard gap between interactions

    // Step 1: Discovery
    const startDiscoveryReq = currentTime;
    const flowCheckMCP = getProgress(startDiscoveryReq, durationDiscoveryReq);
    currentTime += durationDiscoveryReq + GAP;

    const startDiscoveryRes = currentTime;
    const flowToolsList = getProgress(startDiscoveryRes, durationDiscoveryRes);
    currentTime += durationDiscoveryRes + GAP;

    // Ready State
    const startReadyState = currentTime;
    const endReadyState = startReadyState + durationReadyState;
    const readyStateOpacity = interpolate(
        frame, 
        [startReadyState, startReadyState + 10, endReadyState - 10, endReadyState], 
        [0, 1, 1, 0], 
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    // Typing Indicator syncs with Ready State but slightly offset
    const typingOpacity = interpolate(
        frame, 
        [startReadyState + 10, startReadyState + 25, endReadyState, endReadyState + 10], 
        [0, 1, 1, 0], 
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    currentTime += durationReadyState + 10; // Small overlap/transition

    // Step 2: Request
    const startUserReq = currentTime;
    const flowUserReq = getProgress(startUserReq, durationUserReq);
    currentTime += durationUserReq + GAP;

    // Step 3: Reasoning
    const startReasoningReq = currentTime;
    const flowContext = getProgress(startReasoningReq, durationReasoningReq);
    currentTime += durationReasoningReq + GAP;

    const startReasoningRes = currentTime;
    const flowToolCall = getProgress(startReasoningRes, durationReasoningRes);
    currentTime += durationReasoningRes + GAP;

    // Step 4: Execution
    const startExecReq = currentTime;
    const flowExec = getProgress(startExecReq, durationExecReq);
    currentTime += durationExecReq + GAP;

    const startExecRes = currentTime;
    const flowResult = getProgress(startExecRes, durationExecRes);
    currentTime += durationExecRes + GAP;

    // Step 5: Resolution
    const startResolveReq = currentTime;
    const flowUpdate = getProgress(startResolveReq, durationResolveReq);
    currentTime += durationResolveReq + GAP;

    const startResolveThink = currentTime;
    const flowAnswerRaw = getProgress(startResolveThink, durationResolveThink);
    currentTime += durationResolveThink + GAP;

    const startResolveRes = currentTime;
    const flowDeliver = getProgress(startResolveRes, durationResolveRes);
    // End time calculation ends here

    // Determine current step index
    let currentStepIndex = -1;
    if (frame >= 60 && frame < startReadyState) currentStepIndex = 0; // Discovery
    else if (frame >= startUserReq && frame < startReasoningReq) currentStepIndex = 1; // Request
    else if (frame >= startReasoningReq && frame < startExecReq) currentStepIndex = 2; // Reasoning
    else if (frame >= startExecReq && frame < startResolveReq) currentStepIndex = 3; // Execution
    else if (frame >= startResolveReq) currentStepIndex = 4; // Resolution

    // Determine Interaction Text
    let interactionText = "";
    if (frame >= startDiscoveryReq && frame < startDiscoveryReq + durationDiscoveryReq + GAP) interactionText = t.interactions.discovery_req;
    else if (frame >= startDiscoveryRes && frame < startDiscoveryRes + durationDiscoveryRes + GAP) interactionText = t.interactions.discovery_res;
    else if (frame >= startUserReq && frame < startUserReq + durationUserReq + GAP) interactionText = t.interactions.user_req;
    else if (frame >= startReasoningReq && frame < startReasoningReq + durationReasoningReq + GAP) interactionText = t.interactions.reasoning_req;
    else if (frame >= startReasoningRes && frame < startReasoningRes + durationReasoningRes + GAP) interactionText = t.interactions.reasoning_res;
    else if (frame >= startExecReq && frame < startExecReq + durationExecReq + GAP) interactionText = t.interactions.exec_req;
    else if (frame >= startExecRes && frame < startExecRes + durationExecRes + GAP) interactionText = t.interactions.exec_res;
    else if (frame >= startResolveReq && frame < startResolveReq + durationResolveReq + GAP) interactionText = t.interactions.resolve_req;
    else if (frame >= startResolveThink && frame < startResolveThink + durationResolveThink + GAP) interactionText = t.interactions.resolve_think;
    else if (frame >= startResolveRes) interactionText = t.interactions.resolve_res;

    return (
        <AbsoluteFill style={{ backgroundColor: 'transparent' }} data-testid="agent-video">
            {/* Title */}
            <div style={{ position: 'absolute', top: 50, left: 600, width: '1120px', textAlign: 'center', opacity: interpolate(frame, [0, 30], [0, 1]) }}>
                <h1 style={{ color: 'white', fontSize: 60, fontFamily, margin: 0 }}>{t.title}</h1>
                <p style={{ color: '#8b949e', fontSize: 30, marginTop: 10 }}>{t.subtitle}</p>
            </div>

            {/* Step Indicator (Left side) */}
            <StepIndicator steps={t.steps} currentStepIndex={currentStepIndex} fontFamily={fontFamily} />

            {/* Interaction Detail Box */}
            <InteractionDetail 
                stepIndex={currentStepIndex} 
                text={interactionText} 
                isVisible={!!interactionText} 
            />

            {/* Nodes */}
            <Node {...NODES.USER} delay={10} />
            <Node {...NODES.AGENT} delay={20} width={250} height={250} />
            <Node {...NODES.MODEL} delay={30} />
            <Node {...NODES.MCP} delay={40} />
            
            {/* Typing Indicator under User */}
            <TypingIndicator x={NODES.USER.x} y={NODES.USER.y + 120} opacity={typingOpacity} />
            
            {/* System Ready Label */}
            <div style={{
                position: 'absolute',
                left: NODES.AGENT.x,
                top: NODES.AGENT.y - 180, // Above Agent
                transform: 'translate(-50%, 0)',
                backgroundColor: '#238636',
                color: 'white',
                padding: '10px 20px',
                borderRadius: 20,
                fontFamily: 'Inter',
                fontSize: 24,
                fontWeight: 'bold',
                boxShadow: '0 0 20px #23863680',
                opacity: readyStateOpacity,
                zIndex: 100
            }}>
                {t.systemReady}
            </div>

            {/* Flows */}
            
            {/* 1. Discovery */}
            <Flow start={NODES.AGENT} end={NODES.MCP} color={NODES.AGENT.color} progress={flowCheckMCP} label={t.listTools} />
            <XRay x={1440} y={700} code={JSON_SNIPPETS.listTools} progress={flowCheckMCP} direction="right" />

            <Flow start={NODES.MCP} end={NODES.AGENT} color={NODES.MCP.color} progress={flowToolsList} label={t.toolsSpec} />
            <XRay x={1440} y={700} code={JSON_SNIPPETS.toolsSpec} progress={flowToolsList} direction="left" />

            {/* 2. User Request */}
            <Flow start={NODES.USER} end={NODES.AGENT} color={NODES.USER.color} progress={flowUserReq} label={t.checkWeather} />
            <XRay x={880} y={700} code={JSON_SNIPPETS.userReq} progress={flowUserReq} direction="right" />

            {/* 3. Context to Model */}
            <Flow start={NODES.AGENT} end={NODES.MODEL} color={NODES.AGENT.color} progress={flowContext} label={t.msgHistoryTools} />

            {/* 4. Tool Call Request */}
            <Flow start={NODES.MODEL} end={NODES.AGENT} color={NODES.MODEL.color} progress={flowToolCall} label={t.callWeather} />

            {/* 5. Execution */}
            <Flow start={NODES.AGENT} end={NODES.MCP} color={NODES.AGENT.color} progress={flowExec} label={t.execWeather} />
            <XRay x={1440} y={700} code={JSON_SNIPPETS.exec} progress={flowExec} direction="right" />

            {/* 6. Result */}
            <Flow start={NODES.MCP} end={NODES.AGENT} color={NODES.MCP.color} progress={flowResult} label={t.resultWeather} />
            <XRay x={1440} y={700} code={JSON_SNIPPETS.result} progress={flowResult} direction="left" />

            {/* 7. Update Model */}
            <Flow start={NODES.AGENT} end={NODES.MODEL} color={NODES.AGENT.color} progress={flowUpdate} label={t.resultValue} />

            {/* 8. Final Answer */}
            <Flow start={NODES.MODEL} end={NODES.AGENT} color={NODES.MODEL.color} progress={flowAnswerRaw} label={t.answer} />
            <Flow start={NODES.AGENT} end={NODES.USER} color={NODES.AGENT.color} progress={flowDeliver} label={t.answer} />

        </AbsoluteFill>
    );
};
