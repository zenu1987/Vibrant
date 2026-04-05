import React from 'react';

interface AedSymbolProps {
    className?: string;
    size?: number | string;
    color?: string;
}

const AedSymbol: React.FC<AedSymbolProps> = ({ className = '', size = '1.2em', color = 'currentColor' }) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`inline-block align-middle ${className}`}
            style={{ marginBottom: '0.125em', marginRight: '0.125em' }}
        >
            {/* Serif D */}
            <path
                d="M7 4V20M7 4H10C14 4 17 7 17 12C17 17 14 20 10 20H7M7 4H5M7 20H5M10 4H12M10 20H12"
                stroke={color}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Double Bars */}
            <path
                d="M4 10.5H19"
                stroke={color}
                strokeWidth="1.2"
                strokeLinecap="round"
            />
            <path
                d="M4 13.5H19"
                stroke={color}
                strokeWidth="1.2"
                strokeLinecap="round"
            />
        </svg>
    );
};

export default AedSymbol;
