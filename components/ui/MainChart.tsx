"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { TimeRange } from "../../hooks/useCryptoData";

interface MainChartProps {
    data: { time: string; price: number }[];
    timeRange: TimeRange;
    setTimeRange: (range: TimeRange) => void;
}

export default function MainChart({ data, timeRange, setTimeRange }: MainChartProps) {
    return (
        <div className="neo-card p-6 w-full h-[450px] flex flex-col relative">
            {/* Tape Effect: Adapts manually to look good on both */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-yellow-200/80 border border-black/20 rotate-1 backdrop-blur-sm"></div>

            <div className="flex justify-between items-center mb-6">
                {/* FIXED: Removed the ugly .svg extension */}
                <h3 className="text-2xl font-bold">Market Movement</h3>
                <div className="flex gap-2">
                    {(["1H", "24H", "7D"] as TimeRange[]).map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-3 py-1 font-bold border-2 border-[var(--ink)] text-xs transition-all ${
                                timeRange === range
                                    ? "bg-[var(--ink)] text-[var(--paper)]" // Invert colors for active state
                                    : "bg-transparent text-[var(--ink)] hover:opacity-70"
                            }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 w-full min-h-0 font-mono text-xs">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            {/* Hatch Pattern: Uses 'currentColor' to match the theme's ink */}
                            <pattern id="diagonalHatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                                <line x1="0" y1="0" x2="0" y2="10" stroke="var(--ink)" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <XAxis dataKey="time" hide />
                        <YAxis domain={['auto', 'auto']} hide />
                        <Tooltip
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    return (
                                        <div className="neo-card p-2 font-bold text-sm">
                                            ${Number(payload[0].value).toFixed(2)}
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        {/* The Line: Uses CSS Variable for color */}
                        <Area
                            type="step"
                            dataKey="price"
                            stroke="var(--ink)"
                            strokeWidth={3}
                            fill="url(#diagonalHatch)"
                            fillOpacity={0.15}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}