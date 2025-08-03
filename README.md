# React Real-time Market Data Simulator

A modern, responsive React application that simulates real-time stock market data with interactive charts and live price updates.

## Features

- 📊 **Real-time Stock Simulation**: Live price updates every 1.5 seconds for 6 major stocks
- 📈 **Interactive Charts**: Beautiful line charts using Recharts library showing price history
- 🎨 **Modern UI**: Dark theme with Tailwind CSS for a professional look
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🔄 **Live Updates**: Real-time price changes with visual indicators (up/down arrows)
- 📋 **Stock Information**: Displays stock symbol, company name, current price, change, and volume

## Stocks Included

- **AAPL** - Apple Inc.
- **MSFT** - Microsoft Corp.
- **AMZN** - Amazon.com Inc.
- **GOOGL** - Alphabet Inc.
- **VOD** - Vodafone Group Plc
- **MCD** - McDonald's Corp.

## Technologies Used

- **React 18** - Modern React with hooks
- **Recharts** - Responsive chart library for React
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript ES6+** - Modern JavaScript features

## Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd ReactApplication
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## How It Works

The application simulates real-time market data by:

1. **Price Simulation**: Each stock's price fluctuates randomly within a small percentage (±0.5%) of its current value
2. **History Tracking**: Maintains the last 50 price points for each stock to display in charts
3. **Live Updates**: Uses `setInterval` to update prices every 1.5 seconds
4. **Volume Simulation**: Randomly adjusts trading volume for each stock

## Project Structure

```
src/
├── App.jsx          # Main application component
├── index.js         # React entry point
└── index.css        # Tailwind CSS styles
public/
└── index.html       # HTML template
```

## Demo

The application displays a grid of stock cards, each containing:
- Stock symbol and company name
- Current price with color-coded change indicator
- Interactive price history chart
- Current trading volume

*Note: All data is simulated and not representative of real market activity.*

## License

This project is open source and available under the [MIT License](LICENSE).
