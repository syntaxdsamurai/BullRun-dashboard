"use client";

import { useState, useEffect } from "react";

// Initial State: You start with $100k cash and 0 crypto
const INITIAL_STATE = {
    cash: 100000,
    holdings: { BTC: 0, ETH: 0, SOL: 0 } as Record<string, number>,
};

export function usePaperTrading(prices: { BTC: number; ETH: number; SOL: number }) {
    const [portfolio, setPortfolio] = useState(INITIAL_STATE);
    const [hydrated, setHydrated] = useState(false);

    // Load from LocalStorage on startup
    useEffect(() => {
        const saved = localStorage.getItem("bullrun_portfolio");
        if (saved) {
            setPortfolio(JSON.parse(saved));
        }
        setHydrated(true);
    }, []);

    // Save to LocalStorage whenever portfolio changes
    useEffect(() => {
        if (hydrated) {
            localStorage.setItem("bullrun_portfolio", JSON.stringify(portfolio));
        }
    }, [portfolio, hydrated]);

    // Calculate Total Net Worth (Cash + Crypto Value)
    const portfolioValue =
        portfolio.cash +
        portfolio.holdings.BTC * prices.BTC +
        portfolio.holdings.ETH * prices.ETH +
        portfolio.holdings.SOL * prices.SOL;

    const profitPercent = ((portfolioValue - 100000) / 100000) * 100;

    // Action: Trade
    // type: "buy" | "sell"
    // asset: "BTC" | "ETH" | "SOL"
    // amountUSD: How much dollar value to trade
    const trade = (type: "buy" | "sell", asset: "BTC" | "ETH" | "SOL", amountUSD: number) => {
        const currentPrice = prices[asset];
        const assetAmount = amountUSD / currentPrice;

        setPortfolio((prev) => {
            let newCash = prev.cash;
            let newHoldings = { ...prev.holdings };

            if (type === "buy") {
                if (prev.cash >= amountUSD) {
                    newCash -= amountUSD;
                    newHoldings[asset] += assetAmount;
                } else {
                    alert("Not enough CASH to buy!");
                    return prev;
                }
            } else {
                if (prev.holdings[asset] * currentPrice >= amountUSD) {
                    newCash += amountUSD;
                    newHoldings[asset] -= assetAmount;
                } else {
                    alert(`Not enough ${asset} to sell!`);
                    return prev;
                }
            }

            return { cash: newCash, holdings: newHoldings };
        });
    };

    return {
        cash: portfolio.cash,
        holdings: portfolio.holdings,
        portfolioValue,
        profitPercent,
        trade,
        reset: () => setPortfolio(INITIAL_STATE)
    };
}