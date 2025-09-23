"use client";

import { useEffect, useState } from "react";

export default function AuctionTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 59,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const format = (num: number) => String(num).padStart(2, "0");

  return (
    <div className="bg-[#3B3B3B]/50 rounded-[20px] p-5 lg:p-[30px] font-['Space_Mono',monospace]">
      <p className="text-xs mb-2.5">Auction ends in:</p>
      <div className="flex gap-5">
        <div>
          <p className="text-[38px] leading-[normal] font-bold">
            {format(timeLeft.hours)}
          </p>
          <span className="text-xs mt-[5px] inline-block">Hours</span>
        </div>
        <p className="text-[28px] font-bold">:</p>
        <div>
          <p className="text-[38px] leading-[normal] font-bold">
            {format(timeLeft.minutes)}
          </p>
          <span className="text-xs mt-[5px] inline-block">Minutes</span>
        </div>
        <p className="text-[28px] font-bold">:</p>
        <div>
          <p className="text-[38px] leading-[normal] font-bold">
            {format(timeLeft.seconds)}
          </p>
          <span className="text-xs mt-[5px] inline-block">Seconds</span>
        </div>
      </div>
    </div>
  );
}
