import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { Node } from './Node';
import { Flow } from './Flow';
import { XRay } from './XRay';
import { StepIndicator } from './StepIndicator';
import { TypingIndicator } from './TypingIndicator';
import { InteractionDetail } from './InteractionDetail';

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
    msgHistoryTools: 'Сообщ + История',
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

export const AgentMentalModel: React.FC<z.infer<typeof agentSchema>> = ({ language }) => {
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

    // --- Timeline (Slower) ---
    // Total Duration target: ~1300 frames (43s)
    
    // Step 1: Discovery (Even slower to be readable)
    const flowCheckMCP = getProgress(70, 100);   // Agent -> MCP (Slower)
    const flowToolsList = getProgress(190, 100); // MCP -> Agent (Slower)
    
    // Ready State (Pause: 320 - 400)
    const readyStateOpacity = interpolate(frame, [320, 330, 390, 400], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    
    // Typing Indicator (Frames 330 - 410)
    const typingOpacity = interpolate(frame, [330, 345, 400, 410], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    // Step 2: Request (410 - 510)
    const flowUserReq = getProgress(410, 100); // User -> Agent

    // Step 3: Reasoning (520 - 700)
    const flowContext = getProgress(520, 80); // Agent -> Model
    const flowToolCall = getProgress(620, 80); // Model -> Agent

    // Step 4: Execution (720 - 900)
    const flowExec = getProgress(720, 80); // Agent -> MCP
    const flowResult = getProgress(820, 80); // MCP -> Agent

    // Step 5: Resolution (920 - 1200)
    const flowUpdate = getProgress(920, 80); // Agent -> Model
    const flowAnswerRaw = getProgress(1020, 60); // Model -> Agent
    const flowDeliver = getProgress(1100, 60); // Agent -> User

    // Determine current step index
    let currentStepIndex = -1;
    if (frame >= 60 && frame < 300) currentStepIndex = 0; // Discovery
    else if (frame >= 410 && frame < 515) currentStepIndex = 1; // Request
    else if (frame >= 520 && frame < 710) currentStepIndex = 2; // Reasoning
    else if (frame >= 720 && frame < 910) currentStepIndex = 3; // Execution
    else if (frame >= 920) currentStepIndex = 4; // Resolution

    // Determine Interaction Text
    let interactionText = "";
    if (frame >= 70 && frame < 170) interactionText = t.interactions.discovery_req;
    else if (frame >= 190 && frame < 300) interactionText = t.interactions.discovery_res;
    else if (frame >= 410 && frame < 510) interactionText = t.interactions.user_req;
    else if (frame >= 520 && frame < 600) interactionText = t.interactions.reasoning_req;
    else if (frame >= 620 && frame < 700) interactionText = t.interactions.reasoning_res;
    else if (frame >= 720 && frame < 800) interactionText = t.interactions.exec_req;
    else if (frame >= 820 && frame < 900) interactionText = t.interactions.exec_res;
    else if (frame >= 920 && frame < 1000) interactionText = t.interactions.resolve_req;
    else if (frame >= 1020 && frame < 1080) interactionText = t.interactions.resolve_think;
    else if (frame >= 1100) interactionText = t.interactions.resolve_res;

    return (
        <AbsoluteFill style={{ backgroundColor: '#0d1117' }}>
            {/* Title */}
            <div style={{ position: 'absolute', top: 50, left: 600, width: '1120px', textAlign: 'center', opacity: interpolate(frame, [0, 30], [0, 1]) }}>
                <h1 style={{ color: 'white', fontSize: 60, fontFamily: 'Inter', margin: 0 }}>{t.title}</h1>
                <p style={{ color: '#8b949e', fontSize: 30, marginTop: 10 }}>{t.subtitle}</p>
            </div>

            {/* Step Indicator (Left side) */}
            <StepIndicator steps={t.steps} currentStepIndex={currentStepIndex} />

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
