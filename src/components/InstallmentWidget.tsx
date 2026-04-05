import React from 'react';

interface InstallmentWidgetProps {
    total: number;
    className?: string;
}

const InstallmentWidget: React.FC<InstallmentWidgetProps> = ({ total, className = '' }) => {
    if (total <= 0) return null;

    const installmentAmount = (total / 4).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    return (
        <div className={`p-4 border border-neutral-100 rounded-lg bg-neutral-50/50 flex items-center gap-4 ${className}`}>
            <div className="text-[12px] leading-tight">
                Pay <span className="font-bold underline">4 interest-free</span> payments of <br />
                <span className="font-bold">AED {installmentAmount} / mo</span> with
            </div>
            <div className="flex gap-2 ml-auto grayscale items-center">
                <span className="text-[14px] font-black italic tracking-tighter">tabby</span>
                <span className="w-px h-6 bg-neutral-300"></span>
                <span className="text-[14px] font-black italic tracking-tighter text-pink-500">tamara</span>
            </div>
        </div>
    );
};

export default InstallmentWidget;
