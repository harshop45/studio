
'use client';

import React, { useEffect, useState } from 'react';
import ReactConfetti from 'react-confetti';

const Confetti = () => {
  const [windowDimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const fetchWindowDimensions = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };
    
    fetchWindowDimensions();
    
    window.addEventListener('resize', fetchWindowDimensions);
    return () => window.removeEventListener('resize', fetchWindowDimensions);
  }, []);

  if (windowDimension.width === 0) {
    return null;
  }

  return (
    <ReactConfetti
      width={windowDimension.width}
      height={windowDimension.height}
      recycle={false}
      numberOfPieces={500}
      tweenDuration={10000}
    />
  );
};

export default Confetti;
