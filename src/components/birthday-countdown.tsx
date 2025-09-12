
"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import Confetti from "@/components/confetti";

const TimeCard = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <Card className="p-4 md:p-6 rounded-xl shadow-lg bg-card/80 backdrop-blur-sm border-primary/20">
      <div
        className="text-4xl md:text-6xl font-bold text-accent tracking-tighter"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {String(value).padStart(2, '0')}
      </div>
    </Card>
    <div className="mt-2 text-sm md:text-base font-headline text-primary-foreground/80 tracking-wider">
      {label}
    </div>
  </div>
);


export default function BirthdayCountdown() {
  const [targetDate, setTargetDate] = useState<Date | null>(null);
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set birthday to a moment in the very near future to start the confetti
    const birthdayTime = new Date(new Date().getTime() + 100);
    setTargetDate(birthdayTime);
  }, []);

  useEffect(() => {
    if (!targetDate) return;

    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };
    
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);


  if (!targetDate) {
    // Render a placeholder on the server to avoid hydration mismatch
    return (
      <div className="w-full max-w-2xl mx-auto p-4">
        <div className="grid grid-cols-4 gap-2 md:gap-4">
            <TimeCard value={0} label="Days" />
            <TimeCard value={0} label="Hours" />
            <TimeCard value={0} label="Minutes" />
            <TimeCard value={0} label="Seconds" />
        </div>
      </div>
    )
  }

  if (!timeLeft.days && !timeLeft.hours && !timeLeft.minutes && !timeLeft.seconds) {
    return (
        <div className="text-center p-4">
            <Confetti />
            <h3 className="text-3xl font-headline text-accent">Happy Birthday, Meehu!</h3>
        </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div className="grid grid-cols-4 gap-2 md:gap-4">
        <TimeCard value={timeLeft.days} label="Days" />
        <TimeCard value={timeLeft.hours} label="Hours" />
        <TimeCard value={timeLeft.minutes} label="Minutes" />
        <TimeCard value={timeLeft.seconds} label="Seconds" />
      </div>
    </div>
  );
}

