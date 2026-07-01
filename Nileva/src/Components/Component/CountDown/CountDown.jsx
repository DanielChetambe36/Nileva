import React, { useState, useEffect } from "react";

const CountDown = () => {
  // Set end time (2 hours from now)
  const [endTime] = useState(() => new Date(Date.now() + 2 * 60 * 60 * 1000));
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, endTime - Date.now());

      const hh = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const mm = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const ss = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");

      setTimeLeft(`${hh}:${mm}:${ss}`);

      if (diff <= 0) clearInterval(interval);
    };

    tick(); // run immediately

    const interval = setInterval(tick, 1000);

    // cleanup to avoid memory leaks
    return () => clearInterval(interval);
  }, [endTime]);

  return (
    <div>
      <h2 id="countdown">{timeLeft}</h2>
    </div>
  );
};

export default CountDown;