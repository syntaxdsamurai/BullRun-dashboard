"use client";

import { useState } from "react";
import { useCryptoData, TimeRange } from "../hooks/useCryptoData";
import AssetTicker from "../components/ui/AssetTicker";
import MainChart from "../components/ui/MainChart";
import PortfolioCard from "../components/ui/PortfolioCard";
import { Zap, Search, Menu, Activity } from "lucide-react";

export default function BullRunDashboard() {
  const [timeRange, setTimeRange] = useState<TimeRange>("1H");
  const { prices, chartData, isLive } = useCryptoData(timeRange);

  return (
      <main className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col gap-8">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center neo-card p-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-[var(--ink)] text-[var(--paper)] p-2">
              <Zap className="w-6 h-6" fill="currentColor" stroke="none" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold uppercase tracking-tighter flex items-center">
                BullRun
                <span className="text-xs align-top ml-2 bg-[var(--accent-yellow)] px-1 border border-black text-black">BETA</span>
              </h1>
              {/* Subtle Minimal Branding */}
              <span className="text-[10px] font-bold opacity-50 uppercase tracking-widest ml-1">Designed by Dhruv</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Status Label Logic: LIVE or SIMULATION */}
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
              <button className="neo-button"><Search className="w-5 h-5" /></button>
              <button className="neo-button"><Menu className="w-5 h-5" /></button>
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
            <PortfolioCard />

            <div className="neo-card p-6" style={{ backgroundColor: "var(--accent-cyan)" }}>
              <h3 className="font-bold text-xl mb-4 border-b-2 border-black pb-2 text-black">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-white text-black border-2 border-black p-3 font-bold hover:translate-x-1 transition-transform text-left shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  → BUY BITCOIN
                </button>
                <button className="w-full bg-white text-black border-2 border-black p-3 font-bold hover:translate-x-1 transition-transform text-left shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  → SELL ETHEREUM
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}