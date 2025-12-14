"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

interface ReceiptProps {
    type: "buy" | "sell";
    asset: string;
    amount: number;
    timestamp: number;
    onComplete: () => void;
}

export default function ThermalReceipt({ type, asset, amount, timestamp, onComplete }: ReceiptProps) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Trigger slide-in animation
        requestAnimationFrame(() => setVisible(true));

        // Auto-dismiss after 4 seconds
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 500); // Wait for slide-out animation before unmounting
        }, 4000);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div
            className={`absolute left-1/2 -translate-x-1/2 w-64 bg-white shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-50 pointer-events-none font-mono text-xs text-black border-x-2 border-black
            ${visible ? "bottom-[-20px] opacity-100 rotate-[-2deg]" : "-bottom-full opacity-0 rotate-0"}`}
            style={{
                // jagged bottom edge using clip-path
                clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 95% 98%, 90% 100%, 85% 98%, 80% 100%, 75% 98%, 70% 100%, 65% 98%, 60% 100%, 55% 98%, 50% 100%, 45% 98%, 40% 100%, 35% 98%, 30% 100%, 25% 98%, 20% 100%, 15% 98%, 10% 100%, 5% 98%, 0% 100%)",
                paddingBottom: "20px"
            }}
        >
            {/* Receipt Header */}
            <div className="p-4 flex flex-col items-center text-center border-b-2 border-dashed border-black/20 pb-2">
                <Zap size={16} className="mb-1" fill="black" />
                <h4 className="font-bold uppercase tracking-widest">BullRun Co.</h4>
                <span className="text-[10px] opacity-50">Simulation Terminal</span>
            </div>

            {/* Receipt Body */}
            <div className="p-4 space-y-2">
                <div className="flex justify-between">
                    <span className="opacity-50">DATE</span>
                    <span>{new Date(timestamp).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                    <span className="opacity-50">TIME</span>
                    <span>{new Date(timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="my-2 border-t border-black/10" />
                <div className="flex justify-between font-bold text-sm">
                    <span className="uppercase">{type} {asset}</span>
                    <span>${amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                    <span className="opacity-50">FEE</span>
                    <span>$0.00</span>
                </div>
                <div className="my-2 border-t-2 border-black" />
                <div className="flex justify-between font-bold text-lg">
                    <span>TOTAL</span>
                    <span>${amount.toLocaleString()}</span>
                </div>
            </div>

            {/* Receipt Footer (Barcode) */}
            <div className="p-4 pt-0 text-center">
                <div className="font-sketch text-[10px] opacity-50 mb-2">THANK YOU FOR PLAYING</div>
                {/* Fake Barcode */}
                <div className="h-8 w-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/5/5d/UPC-A-036000291452.png')] bg-cover opacity-80 grayscale mix-blend-multiply"></div>
            </div>
        </div>
    );
}