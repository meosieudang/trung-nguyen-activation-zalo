import React, { CSSProperties } from 'react';

const BlurView = ({ children, style, onPress }: { children?: React.ReactNode; style?: CSSProperties; onPress?: () => void }) => {
    return (
        <div
            style={{
                background: 'rgba(255, 255, 255, 0.35)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                padding: '1rem',
                borderRadius: '1rem',
                ...style
            }}
            onClick={onPress}
        >
            {children}
        </div>
    );
};

export default BlurView;
