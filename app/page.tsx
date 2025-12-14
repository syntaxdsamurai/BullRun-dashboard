"use client";

import { useState } from "react";
import { useCryptoData, TimeRange } from "../hooks/useCryptoData";
import { usePaperTrading } from "../hooks/usePaperTrading";
import AssetTicker from "../components/ui/AssetTicker";
import MainChart from "../components/ui/MainChart";
import PortfolioCard from "../components/ui/PortfolioCard";
import ThermalReceipt from "../components/ui/ThermalReceipt"; // NEW IMPORT
import { Zap, Search, Menu, Activity } from "lucide-react";

export default function BullRunDashboard() {
  const [timeRange, setTimeRange] = useState<TimeRange>("1H");

  // State for the Receipt Animation
  const [receipt, setReceipt] = useState<{ type: "buy" | "sell", asset: string, amount: number, id: number } | null>(null);

  const { prices, chartData, isLive, trend } = useCryptoData(timeRange);
  const { portfolioValue, profitPercent, cash, trade, reset } = usePaperTrading(prices);

  const isBullish = trend === "up";
  const bgTheme = isBullish ? "bg-green-50 dark:bg-transparent" : "bg-red-50 dark:bg-transparent";
  const gridColor = isBullish ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)";

  // Wrapper function to handle Trade + Receipt trigger
  const handleTrade = (type: "buy" | "sell", asset: string, amount: number) => {
    trade(type, asset as any, amount);
    // Trigger the receipt
    setReceipt({ type, asset, amount, id: Date.now() });
  };

  return (
      <main
          className={`min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col gap-8 transition-colors duration-1000 ${bgTheme}`}
          style={{
            backgroundImage: `linear-gradient(${gridColor} 1px, transparent 1px), linear-gradient(90deg, ${gridColor} 1px, transparent 1px)`
          }}
      >
        {/* --- RENDER RECEIPT IF EXISTS --- */}
        {receipt && (
            <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
              <ThermalReceipt
                  key={receipt.id} // Key forces re-render on new trade
                  type={receipt.type}
                  asset={receipt.asset}
                  amount={receipt.amount}
                  timestamp={receipt.id}
                  onComplete={() => setReceipt(null)}
              />
            </div>
        )}

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center neo-card p-4 gap-4 bg-white">
          <div className="flex items-center gap-3">
            <div className={`bg-[var(--ink)] text-[var(--paper)] p-2 transition-transform ${!isBullish ? 'rotate-180' : ''}`}>
              <Zap className="w-6 h-6" fill="currentColor" stroke="none" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold uppercase tracking-tighter flex items-center">
                BullRun
                <span className="text-xs align-top ml-2 bg-[var(--accent-yellow)] px-1 border border-black text-black">BETA</span>
              </h1>
              <span className="text-[10px] font-bold opacity-50 uppercase tracking-widest ml-1">Designed by Dhruv</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isLive ? (
                <span className="flex items-center gap-2 text-xs font-bold px-3 py-1 border-2 border-[var(--ink)] rounded-full" style={{ backgroundColor: "var(--accent-green)", color: "black" }}>
              <span className="w-2 h-2 bg-black rounded-full animate-pulse" /> LIVE
            </span>
            ) : (
                <span className="flex items-center gap-2 text-xs font-bold px-3 py-1 border-2 border-[var(--ink)] rounded-full" style={{ backgroundColor: "var(--accent-red)", color: "black" }}>
              <Activity className="w-3 h-3" /> SIMULATION
            </span>
            )}

            <div className="hidden md:flex gap-2">
              <button className="neo-button bg-white"><Search className="w-5 h-5" /></button>
              <button className="neo-button bg-white"><Menu className="w-5 h-5" /></button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 flex flex-col gap-8">
            <section> <AssetTicker prices={prices} /> </section>
            <section>
              <MainChart data={chartData} timeRange={timeRange} setTimeRange={setTimeRange} />
            </section>
          </div>

          <div className="md:col-span-4 flex flex-col gap-8">
            <PortfolioCard
                value={portfolioValue}
                profit={profitPercent}
                cash={cash}
                onReset={reset}
            />

            <div className="neo-card p-6 relative" style={{ backgroundColor: "var(--accent-cyan)" }}>
              <div className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold px-2 py-1 rotate-3">
                GAME MODE
              </div>

              <h3 className="font-bold text-xl mb-4 border-b-2 border-black pb-2 text-black">Quick Actions</h3>
              <div className="space-y-3">
                <button
                    onClick={() => handleTrade("buy", "BTC", 5000)}
                    className="w-full bg-white text-black border-2 border-black p-3 font-bold hover:translate-x-1 transition-transform text-left shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1"
                >
                  + BUY BTC ($5,000)
                </button>
                <button
                    onClick={() => handleTrade("sell", "BTC", 5000)}
                    className="w-full bg-[var(--accent-red)] text-black border-2 border-black p-3 font-bold hover:translate-x-1 transition-transform text-left shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1"
                >
                  - SELL BTC ($5,000)
                </button>
              </div>
              <p className="text-[10px] text-center mt-4 opacity-50 font-mono text-black">
                * This is a simulation for entertainment.
              </p>
            </div>
          </div>
        </div>
      </main>
  );
}