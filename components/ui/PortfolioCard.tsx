"use client";
import { Wallet, RotateCcw } from "lucide-react";

interface PortfolioProps {
    value: number;
    profit: number;
    cash: number;
    onReset: () => void;
}

export default function PortfolioCard({ value, profit, cash, onReset }: PortfolioProps) {
    const isProfit = profit >= 0;

    return (
        <div className="neo-card bg-[#fff37a] p-6 h-full flex flex-col relative overflow-hidden transition-all duration-500">
            {/* Background Icon */}
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Wallet size={120} strokeWidth={1} />
            </div>

            <div className="z-10 flex flex-col h-full">
                <div className="flex justify-between items-start">
                    <div className="text-sm font-bold uppercase tracking-widest mb-1 border-b-2 border-black inline-block">
                        My Portfolio
                    </div>
                    <button onClick={onReset} className="opacity-50 hover:opacity-100 p-1" title="Reset Game">
                        <RotateCcw size={14} />
                    </button>
                </div>

                <h2 className="font-mono text-4xl font-bold mt-2">
                    ${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </h2>

                <div className="text-xs font-mono mt-1 opacity-70">
                    CASH: ${cash.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>

                <div className="mt-auto pt-4">
                    <div className={`p-2 bg-white border-2 border-black inline-flex items-center gap-2 font-bold text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}>
                        <span className={isProfit ? "text-green-600" : "text-red-600"}>
                            {isProfit ? "▲" : "▼"} {Math.abs(profit).toFixed(2)}%
                        </span>
                        <span>{isProfit ? "GAIN" : "LOSS"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}