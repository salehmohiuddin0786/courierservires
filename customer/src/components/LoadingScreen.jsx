"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className="loading-overlay fixed inset-0 z-50 grid place-items-center bg-[#273338] text-white">
      <div className="text-center">
        <div className="relative mx-auto h-20 w-20">
          <div className="loader-ring absolute inset-0 rounded-full border-4 border-[#9CB080]/25 border-t-[#9CB080]" />
          <div className="loader-pulse absolute inset-4 rounded-full bg-[#618764]" />
        </div>
        <h2 className="mt-6 text-xl font-bold">Digital Crowd Tech Courier</h2>
        <p className="mt-2 text-sm text-[#9CB080]">Preparing customer portal</p>
      </div>
    </div>
  );
}
