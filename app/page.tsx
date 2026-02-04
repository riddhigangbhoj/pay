"use client";

import { useState } from "react";
import TheBase from "./variants/TheBase";
import Solution1 from "./variants/Solution1";
import Solution2 from "./variants/Solution2";
import Solution3 from "./variants/Solution3";

const variants = [
  { key: "solution1", label: "Solution 1", component: <Solution1 /> },
  { key: "solution2", label: "Solution 2", component: <Solution2 /> },
  { key: "solution3", label: "Solution 3", component: <Solution3 /> },
  { key: "base", label: "The Base", component: <TheBase /> },
] as const;

export default function GooglePayMockup() {
  const [active, setActive] = useState("solution1");

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-[#c9d6df] via-[#e2e2e2] to-[#d4d4d4] p-8">
      {/* Variant Switcher */}
      <div className="flex gap-2 mb-8 bg-white/60 backdrop-blur-sm rounded-full p-1.5 shadow-sm">
        {variants.map((v) => (
          <button
            key={v.key}
            onClick={() => setActive(v.key)}
            className={`px-5 py-2 rounded-full text-[14px] font-medium transition-all ${
              active === v.key
                ? "bg-[#1a73e8] text-white shadow-md"
                : "text-[#5f6368] hover:bg-white/80"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Active Variant */}
      {variants.find((v) => v.key === active)?.component}
    </div>
  );
}
