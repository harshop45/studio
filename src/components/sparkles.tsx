
'use client';

import React, { useState, useEffect } from 'react';

const generateSparkle = () => {
  return {
    id: String(Math.random()),
    createdAt: Date.now(),
    style: {
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      width: `${Math.random() * 4 + 2}px`,
      height: `${Math.random() * 4 + 2}px`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${Math.random() * 2 + 1}s`,
    },
  };
};

const Sparkles = () => {
  const [sparkles, setSparkles] = useState<ReturnType<typeof generateSparkle>[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const newSparkle = generateSparkle();
      const updatedSparkles = sparkles.filter(sp => (now - sp.createdAt) < 3000);
      setSparkles([...updatedSparkles, newSparkle]);
    }, 150);

    return () => clearInterval(interval);
  }, [sparkles]);

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {sparkles.map(sparkle => (
        <div key={sparkle.id} className="sparkle" style={sparkle.style} />
      ))}
    </div>
  );
};

export default Sparkles;
