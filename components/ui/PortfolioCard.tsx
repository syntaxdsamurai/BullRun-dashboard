"use client";
import { Wallet } from "lucide-react";

export default function PortfolioCard() {
    return (
        <div className="neo-card bg-[#fff37a] p-6 h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Wallet size={120} strokeWidth={1} />
            </div>

            <div className="z-10 mt-auto">
                <div className="text-sm font-bold uppercase tracking-widest mb-1 border-b-2 border-black inline-block">My Holdings</div>
                <h2 className="font-mono text-4xl font-bold mt-2">$124,592</h2>
                <div className="mt-4 p-2 bg-white border-2 border-black inline-flex items-center gap-2 font-bold text-sm">
                    <span className="text-green-600">▲ 12.5%</span>
                    <span>GAIN</span>
                </div>
            </div>
        </div>
    );
}