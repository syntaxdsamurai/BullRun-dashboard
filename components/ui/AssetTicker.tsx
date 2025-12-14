"use client";

import { TrendingUp } from "lucide-react";

interface AssetTickerProps {
    prices: { BTC: number; ETH: number; SOL: number };
}

export default function AssetTicker({ prices }: AssetTickerProps) {
    const assets = [
        // Use style={{ backgroundColor: ... }} to tap into our CSS variables
        { symbol: "BTC", colorVar: "var(--accent-pink)", price: prices.BTC },
        { symbol: "ETH", colorVar: "var(--accent-cyan)", price: prices.ETH },
        { symbol: "SOL", colorVar: "var(--accent-yellow)", price: prices.SOL },
    ];

    return (
        <div className="flex flex-wrap gap-4 w-full">
            {assets.map((asset) => (
                <div
                    key={asset.symbol}
                    className="neo-card p-4 min-w-[180px] flex-1 flex flex-col justify-between"
                    // Override the card background with the accent color
                    style={{ backgroundColor: asset.colorVar }}
                >
                    {/* Force text color to black for these specific colored cards, even in dark mode, for readability */}
                    <div className="flex justify-between items-start border-b-2 border-black pb-2 mb-2 text-black">
                        <span className="font-bold text-xl">{asset.symbol}</span>
                        <TrendingUp className="w-6 h-6 text-black" strokeWidth={3} />
                    </div>
                    <div className="font-mono text-2xl font-bold tracking-tight text-black">
                        ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                </div>
            ))}
        </div>
    );
}