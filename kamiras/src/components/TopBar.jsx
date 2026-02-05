import React, { useState, useEffect } from "react";

export default function TopBar() {
  const messages = [
    "Worldwide Shipping!",
    "COD Available",
    "Welcome Bonus: Rs 100 just for you",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [messages.length]);

  return (
    <div className="fixed top-0 left-0 w-full bg-sky-300 py-2 px-4 flex items-center justify-between z-50">
      
      <button className="text-black text-lg">
        &#8249;
      </button>

      {/* Important: Add key to force re-render properly */}
      <div
        key={index}
        className="flex-1 text-center text-sm font-semibold tracking-wide"
      >
        {messages[index]}
      </div>

      <button className="text-black text-lg">
        &#8250;
      </button>

    </div>
  );
}
