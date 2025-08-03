import React, { useState, useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

// Main App component
export default function App() {
  // State for the stock data, a list of objects
  const [stocks, setStocks] = useState([
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 150.00,
      change: 0.00,
      volume: 1000000,
      history: [{ time: Date.now(), price: 150.00 }],
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      price: 300.00,
      change: 0.00,
      volume: 1500000,
      history: [{ time: Date.now(), price: 300.00 }],
    },
    {
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 3300.00,
      change: 0.00,
      volume: 800000,
      history: [{ time: Date.now(), price: 3300.00 }],
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 2800.00,
      change: 0.00,
      volume: 950000,
      history: [{ time: Date.now(), price: 2800.00 }],
    },
    {
      symbol: 'VOD',
      name: 'Vodafone Group Plc',
      price: 1.25,
      change: 0.00,
      volume: 2500000,
      history: [{ time: Date.now(), price: 1.25 }],
    },
    {
      symbol: 'MCD',
      name: 'McDonald\'s Corp.',
      price: 250.00,
      change: 0.00,
      volume: 600000,
      history: [{ time: Date.now(), price: 250.00 }],
    },
  ]);

  // Ref to store the interval ID for cleanup
  const intervalRef = useRef();

  // useEffect hook to handle the market data simulation
  useEffect(() => {
    // Function to update stock prices
    const updateMarketData = () => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          // Simulate price change (small random fluctuation)
          const newPrice = stock.price + (Math.random() * 2 - 1) * (stock.price * 0.005);
          const change = newPrice - stock.history[0].price;

          // Keep history to a reasonable length
          const newHistory = [...stock.history, { time: Date.now(), price: newPrice }];
          if (newHistory.length > 50) {
            newHistory.shift(); // Remove the oldest data point
          }

          return {
            ...stock,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat(change.toFixed(2)),
            volume: stock.volume + Math.floor(Math.random() * 10000) - 5000,
            history: newHistory,
          };
        })
      );
    };

    // Set up a new interval to update data every 1.5 seconds
    intervalRef.current = setInterval(updateMarketData, 1500);

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-8 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-blue-400">
          Market Data Simulator
        </h1>
        <p className="mt-2 text-gray-400 text-lg">
          Simulated real-time market activity for top equities.
        </p>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stocks.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </main>

      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>Data is simulated and not representative of real market activity.</p>
      </footer>
    </div>
  );
}

// StockCard component to display a single stock's data
const StockCard = ({ stock }) => {
  const isPositive = stock.change > 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';

  // Inline SVG for the up arrow
  const UpArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-1">
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </svg>
  );

  // Inline SVG for the down arrow
  const DownArrow = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 mr-1">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );

  // Custom tooltip for the chart
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const formattedTime = new Date(data.time).toLocaleTimeString();
      return (
        <div className="bg-gray-800 p-2 rounded-lg shadow-lg border border-gray-700">
          <p className="text-gray-300 text-sm">{formattedTime}</p>
          <p className="text-white font-bold">Price: ${data.price.toFixed(2)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col hover:shadow-xl transition-shadow duration-300 border border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-100">{stock.symbol}</h2>
          <p className="text-gray-400">{stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-extrabold text-blue-400">
            ${stock.price.toFixed(2)}
          </p>
          <p className={`flex items-center justify-end text-lg font-semibold ${changeColor}`}>
            {isPositive ? <UpArrow /> : <DownArrow />}
            {stock.change.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="flex-grow min-h-[150px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={stock.history}
            margin={{ top: 5, right: 0, left: -25, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" opacity={0.5} />
            <XAxis
              dataKey="time"
              stroke="#cbd5e0"
              fontSize={12}
              tickFormatter={(unixTime) => new Date(unixTime).toLocaleTimeString()}
              hide={true}
            />
            <YAxis
              dataKey="price"
              stroke="#cbd5e0"
              fontSize={12}
              domain={['dataMin', 'dataMax']}
              tickFormatter={(price) => `$${price.toFixed(2)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="price"
              stroke={isPositive ? '#34d399' : '#f87171'}
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 text-gray-400">
        <p>Volume: <span className="font-semibold text-gray-200">{stock.volume.toLocaleString()}</span></p>
      </div>
    </div>
  );
};
