# 🐂 BullRun Dashboard

> **"Asset tracking for the cartoon capitalist."**

A **Neo-Brutalist / Sketchbook** styled cryptocurrency dashboard built with **Next.js 16**. It blends real-time market data with a tactile, gamified interface that feels like a physical notebook on a trading desk.

## 🎨 The Aesthetic: "Sketchbook Brutalism"
This project rejects the clean, glassmorphic look of modern SaaS. Instead, it embraces:
* **Hard Edges:** 2px solid black borders on everything.
* **High Contrast:** Black ink on White paper (or Blueprint Blue in Dark Mode).
* **Tactile Feedback:** Thermal receipts that physically slide out when you trade.
* **Dynamic Mood:** The entire UI shifts color (Green/Red) based on Bitcoin's hourly trend.

## 🕹️ Key Features

### 1. 📈 Live vs. Simulation Mode
The app attempts to connect to the **CoinCap API** for real-time prices (BTC, ETH, SOL).
* **Success:** Displays a green **"LIVE"** badge.
* **Fail:** Automatically falls back to a **"SIMULATION"** mode with realistic dummy data so the UI never breaks.

### 2. 💸 Paper Trading Game
A fully functional trading simulator that lives in your browser.
* Start with **$100,000 fake cash**.
* Buy and Sell assets at real-time prices.
* **Persistence:** Your portfolio is saved to `localStorage`, so you don't lose your millions on refresh.

### 3. 🧾 The Thermal Receipt
The "Wow" factor. Every time you execute a trade, a CSS-animated **Thermal Receipt** prints out from the bottom of the screen, complete with a jagged paper-tear edge and a fake barcode.

### 4. 🌗 Blueprint Dark Mode
* **Light Mode:** Clean white paper with a light grid.
* **Dark Mode:** Deep blue architectural blueprint with chalk-white text.

## 🛠️ Tech Stack
* **Framework:** Next.js 16 (App Router)
* **Styling:** Tailwind CSS v4 (Alpha) + Custom CSS Variables
* **Icons:** Lucide React
* **Charts:** Recharts (Customized with hatch patterns and sketch lines)
* **Font:** Patrick Hand (Handwriting) & Space Mono (Data)

## 🚀 Getting Started

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/bullrun-dashboard.git](https://github.com/your-username/bullrun-dashboard.git)
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the dashboard:**
    Visit [BullRun Dashboard](https://bull-run-dashboard-by-dhruv.vercel.app/)

## 👨‍💻 Author
**Designed & Developed by Dhruv**

---
*Disclaimer: This is a simulation for entertainment purposes only.*