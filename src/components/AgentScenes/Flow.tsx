import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from 'remotion';

interface Point {
    x: number;
    y: number;
}

interface FlowProps {
    start: Point;
    end: Point;
    color: string;
    label?: string;
    progress: number; // 0 to 1
    showLine?: boolean;
}

export const Flow: React.FC<FlowProps> = ({
    start,
    end,
    color,
    label,
    progress,
    showLine = true,
}) => {
    // Calculate distance and angle for the line (optional, but CSS transform is easier)
    const deltaX = end.x - start.x;
    const deltaY = end.y - start.y;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

    // Current packet position
    const currentX = interpolate(progress, [0, 1], [start.x, end.x]);
    const currentY = interpolate(progress, [0, 1], [start.y, end.y]);

    return (
        <>
            {/* The Line */}
            {showLine && (
                <div
                    style={{
                        position: 'absolute',
                        left: start.x,
                        top: start.y,
                        width: distance,
                        height: 4,
                        backgroundColor: '#30363d',
                        transformOrigin: '0 50%',
                        transform: `rotate(${angle}deg)`,
                        zIndex: 1,
                    }}
                />
            )}

            {/* The Packet */}
            {progress > 0 && progress < 1 && (
                <div
                    style={{
                        position: 'absolute',
                        left: currentX,
                        top: currentY,
                        transform: 'translate(-50%, -50%)',
                        zIndex: 20,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <div
                        style={{
                            width: 20,
                            height: 20,
                            borderRadius: '50%',
                            backgroundColor: color,
                            boxShadow: `0 0 15px ${color}`,
                        }}
                    />
                    {label && (
                        <div
                            style={{
                                marginTop: 8,
                                backgroundColor: '#0d1117',
                                padding: '8px 16px',
                                borderRadius: 8,
                                border: `2px solid ${color}`,
                                color: color,
                                fontSize: 24,
                                fontWeight: 'bold',
                                fontFamily: 'JetBrains Mono',
                                whiteSpace: 'nowrap',
                                boxShadow: `0 0 10px ${color}40`,
                            }}
                        >
                            {label}
                        </div>
                    )}
                </div>
            )}
        </>
    );
};
