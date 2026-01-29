import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface NodeProps {
    x: number;
    y: number;
    width?: number;
    height?: number;
    color: string;
    title: string;
    icon?: string;
    delay?: number;
    scale?: number;
}

export const Node: React.FC<NodeProps> = ({
    x,
    y,
    width = 200,
    height = 200,
    color,
    title,
    icon,
    delay = 0,
    scale: targetScale = 1,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const spr = spring({
        frame: frame - delay,
        fps,
        config: { damping: 12 },
    });

    const scale = interpolate(spr, [0, 1], [0, targetScale]);
    const opacity = interpolate(frame, [delay, delay + 10], [0, 1]);

    return (
        <div
            style={{
                position: 'absolute',
                left: x - width / 2,
                top: y - height / 2,
                width,
                height,
                backgroundColor: '#161b22',
                border: `4px solid ${color}`,
                borderRadius: '50%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                transform: `scale(${scale})`,
                opacity,
                boxShadow: `0 0 30px ${color}40`,
                zIndex: 10,
            }}
        >
            <div style={{ fontSize: 48, marginBottom: 10 }}>{icon}</div>
            <div
                style={{
                    color: 'white',
                    fontSize: 24,
                    fontWeight: 'bold',
                    fontFamily: 'Inter',
                    textAlign: 'center',
                }}
            >
                {title}
            </div>
        </div>
    );
};
