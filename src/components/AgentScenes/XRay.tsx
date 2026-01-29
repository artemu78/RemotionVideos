import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

interface XRayProps {
    x: number;
    y: number;
    code: string;
    progress: number; // 0 to 1
    direction: 'left' | 'right'; // visual flair, maybe slide slightly
}

export const XRay: React.FC<XRayProps> = ({ x, y, code, progress, direction }) => {
    // Only show when progress is active (0 < p < 1)
    if (progress <= 0 || progress >= 1) return null;

    // Fade in quickly, stay, fade out quickly
    const opacity = interpolate(progress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    
    // Slight slide effect based on direction
    const slideOffset = interpolate(progress, [0, 1], [direction === 'right' ? -20 : 20, direction === 'right' ? 20 : -20]);
    
    // Scale effect for "popping" up
    const scale = interpolate(progress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

    return (
        <div
            style={{
                position: 'absolute',
                left: x,
                top: y - 20, // Small gap from the line
                transform: `translate(-50%, -100%) translateX(${slideOffset}px) scale(${scale})`,
                opacity,
                zIndex: 5, // Behind nodes (10) and packets (20)
                pointerEvents: 'none',
            }}
        >
            <div
                style={{
                    backgroundColor: 'rgba(13, 17, 23, 0.9)', // Darker semi-transparent
                    backdropFilter: 'blur(6px)',
                    border: '2px solid #30363d',
                    borderRadius: 12,
                    padding: '20px 24px',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    minWidth: 450,
                }}
            >
                <div
                    style={{
                        fontSize: 16,
                        color: '#7ee787',
                        marginBottom: 12,
                        textTransform: 'uppercase',
                        letterSpacing: 2,
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10
                    }}
                >
                    <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#7ee787', boxShadow: '0 0 8px #7ee787' }} />
                    JSON-RPC Debug
                </div>
                <pre
                    style={{
                        margin: 0,
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: 20,
                        color: '#c9d1d9',
                        lineHeight: 1.5,
                        whiteSpace: 'pre-wrap',
                        textAlign: 'left',
                    }}
                >
                    {code}
                </pre>
            </div>
        </div>
    );
};
