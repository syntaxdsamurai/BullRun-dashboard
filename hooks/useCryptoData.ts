"use client";

import { useState, useEffect, useCallback } from "react";

export type TimeRange = "1H" | "24H" | "7D";

interface CoinCapAsset {
    id: string;
    priceUsd: string;
}

interface CoinCapHistory {
    priceUsd: string;
    time: number;
}

export function useCryptoData(selectedRange: TimeRange) {
    // Default to false (Simulation) so we don't lie to the user.
    // It will flip to true ONLY if the API succeeds.
    const [isLive, setIsLive] = useState(false);

    // Default values to prevent "0.00" flash on load
    const [prices, setPrices] = useState({ BTC: 65000, ETH: 3500, SOL: 150 });
    const [chartData, setChartData] = useState<{ time: string; price: number }[]>([]);

    // 1. Fetch Current Prices (BTC, ETH, SOL)
    const fetchPrices = useCallback(async () => {
        try {
            const res = await fetch("https://api.coincap.io/v2/assets?ids=bitcoin,ethereum,solana");

            if (!res.ok) throw new Error("Price API Failed");

            const data = await res.json();

            const newPrices: any = {};
            data.data.forEach((asset: CoinCapAsset) => {
                if (asset.id === "bitcoin") newPrices.BTC = parseFloat(asset.priceUsd);
                if (asset.id === "ethereum") newPrices.ETH = parseFloat(asset.priceUsd);
                if (asset.id === "solana") newPrices.SOL = parseFloat(asset.priceUsd);
            });

            setPrices((prev) => ({ ...prev, ...newPrices }));
            setIsLive(true); // Success: We are LIVE
        } catch (err) {
            console.warn("Live prices failed, using simulation data.", err);
            setIsLive(false); // Fail: Fallback to SIMULATION
        }
    }, []);

    // 2. Fetch Historical Chart Data (Bitcoin only for the main chart)
    const fetchHistory = useCallback(async () => {
        try {
            const intervalMap = { "1H": "m1", "24H": "m30", "7D": "h12" };
            const interval = intervalMap[selectedRange];

            const end = Date.now();
            const rangeMs = {
                "1H": 3600 * 1000,
                "24H": 86400 * 1000,
                "7D": 7 * 86400 * 1000,
            };
            const start = end - rangeMs[selectedRange];

            const res = await fetch(
                `https://api.coincap.io/v2/assets/bitcoin/history?interval=${interval}&start=${start}&end=${end}`
            );

            if (!res.ok) throw new Error("History API Failed");

            const json = await res.json();

            const formattedData = json.data.map((point: CoinCapHistory) => ({
                time: new Date(point.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                price: parseFloat(point.priceUsd),
            }));

            setChartData(formattedData);
        } catch (err) {
            console.warn("History API failed, using simulation fallback.");

            // FALLBACK: Generate fake smooth data
            const points = selectedRange === "1H" ? 60 : 24;
            const base = 64000;
            setChartData(Array.from({ length: points }).map((_, i) => ({
                time: i.toString(),
                price: base + Math.sin(i) * 500 + Math.random() * 200,
            })));
        }
    }, [selectedRange]);

    useEffect(() => {
        fetchPrices();
        fetchHistory();

        const intervalId = setInterval(fetchPrices, 10000);
        return () => clearInterval(intervalId);
    }, [fetchPrices, fetchHistory]);

    return { prices, chartData, isLive };
}