"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MagnifyingGlass,
  QrCode,
  ArrowsDownUp,
  Bank,
  DeviceMobile,
  WifiHigh,
  CaretDown,
  House,
  Trophy,
  ArrowLeft,
  Check,
  X,
  Heart,
  Stack,
} from "@phosphor-icons/react";

// Status Bar Component
function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 py-2 bg-white">
      <span className="text-[15px] font-semibold text-black">8:33</span>
      <div className="flex items-center gap-1">
        <div className="flex gap-[2px]">
          <div className="w-[3px] h-[10px] bg-black rounded-sm" />
          <div className="w-[3px] h-[10px] bg-black rounded-sm" />
          <div className="w-[3px] h-[14px] bg-black rounded-sm" />
          <div className="w-[3px] h-[14px] bg-black/30 rounded-sm" />
        </div>
        <WifiHigh className="w-4 h-4 text-black ml-1" weight="thin" />
        <div className="flex items-center ml-1 bg-[#ffd60a] rounded-sm px-1">
          <span className="text-[10px] font-bold text-black">19</span>
        </div>
      </div>
    </div>
  );
}

// Search Bar Component
function SearchBar() {
  return (
    <div className="flex items-center gap-3 px-4 pt-1.5 pb-3 bg-white">
      <div className="flex-1 flex items-center gap-3 bg-[#f1f3f4] rounded-full px-4 py-3">
        <MagnifyingGlass className="w-5 h-5 text-[#5f6368]" weight="thin" />
        <span className="text-[#5f6368] text-[15px]">Pay anyone on UPI</span>
      </div>
      <div className="w-10 h-10 rounded-full bg-[#673ab7] flex items-center justify-center">
        <span className="text-white font-medium text-lg">A</span>
      </div>
    </div>
  );
}

// Seeded random for deterministic grid intensities
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Activity Grid Component (GitHub-style)
function ActivityGrid() {
  const days = [
    { label: "M", weekend: false },
    { label: "T", weekend: false },
    { label: "W", weekend: false },
    { label: "T", weekend: false },
    { label: "F", weekend: false },
    { label: "S", weekend: false },
    { label: "S", weekend: true },
  ];
  const timeSlots = [
    { label: "Morning", hours: ["6a", "10a"] },
    { label: "Afternoon", hours: ["2p"] },
    { label: "Evening", hours: ["6p", "10p"] },
    { label: "Night", hours: ["2a"] },
  ];

  const intensities = [0.12, 0.2, 0.3, 0.4, 0.5];

  // Flatten all hours into a single list for the grid
  const allRows = timeSlots.flatMap((slot, slotIdx) =>
    slot.hours.map((hour, hourIdx) => ({ hour, slotIdx, hourIdx, isNight: slot.label === "Night" }))
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="mx-4 rounded-2xl bg-white border border-[#dadce0] p-3 relative overflow-hidden"
    >
      {/* Day headers */}
      <div className="grid gap-0 mb-0" style={{ gridTemplateColumns: "28px repeat(7, 1fr)" }}>
        <div />
        {days.map((day, i) => (
          <div key={i} className={`text-[8px] text-center font-medium pb-1 ${day.weekend ? "text-red-400" : "text-[#5f6368]"}`}>
            {day.label}
          </div>
        ))}
      </div>

      {/* Merged grid */}
      <div className="rounded-lg overflow-hidden">
        {allRows.map((row, rowIdx) => (
          <div
            key={row.hour}
            className="grid gap-0"
            style={{ gridTemplateColumns: "28px repeat(7, 1fr)" }}
          >
            <div className="text-[7px] text-[#5f6368] flex items-center justify-end pr-1 font-medium h-[20px]">
              {row.hour}
            </div>
            {days.map((day, dayIdx) => {
              const seed = row.slotIdx * 100 + row.hourIdx * 10 + dayIdx + 42;
              const rand = seededRandom(seed);
              const hasActivity = rand > 0.3;
              const intensity = hasActivity
                ? intensities[Math.floor(seededRandom(seed + 7) * intensities.length)]
                : 0;

              // Non-routine spending highlights on weekend
              // Phoenix Mall: Sat afternoon (rowIdx=2, dayIdx=5) - pastel coral
              // XYZ Restaurant: Sat evening (rowIdx=3, dayIdx=5) - pastel mint
              // ABC Cafe: Sun morning (rowIdx=1, dayIdx=6) - pastel coral
              const nonRoutineKey = `${rowIdx}-${dayIdx}`;
              const nonRoutineColors: Record<string, string> = {
                "2-5": "rgba(255, 100, 100, 0.85)",  // ABC Cafe - red
                "3-5": "rgba(80, 150, 255, 0.85)",   // Phoenix Mall - blue
                "1-6": "rgba(60, 190, 110, 0.85)",   // XYZ Restaurant - green
              };

              const bgColor = nonRoutineColors[nonRoutineKey]
                ? nonRoutineColors[nonRoutineKey]
                : row.isNight
                  ? hasActivity
                    ? `rgba(25, 25, 112, ${intensity * 0.4 + 0.05})`
                    : "rgba(25, 25, 112, 0.05)"
                  : `rgba(250, 204, 21, ${hasActivity ? Math.max(intensity, 0.12) : 0.06})`;

              return (
                <motion.div
                  key={dayIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 + rowIdx * 0.03 + dayIdx * 0.015 }}
                  className="h-[20px]"
                  style={{ backgroundColor: bgColor }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Action Button Component
function ActionButton({
  icon,
  label,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  delay: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="flex flex-col items-center gap-2 action-btn"
    >
      <div className="w-16 h-16 rounded-2xl bg-[#d3e3fd] flex items-center justify-center">
        {icon}
      </div>
      <span className="text-[12px] text-[#202124] text-center leading-tight">
        {label}
      </span>
    </motion.button>
  );
}

// Action Buttons Grid
function ActionButtons() {
  return (
    <div className="grid grid-cols-4 gap-4 px-6 py-4">
      <ActionButton
        icon={<QrCode className="w-7 h-7 text-[#1a73e8]" weight="thin" />}
        label="Scan any QR code"
        delay={0.15}
      />
      <ActionButton
        icon={<ArrowsDownUp className="w-7 h-7 text-[#1a73e8]" weight="thin" />}
        label="Pay anyone"
        delay={0.2}
      />
      <ActionButton
        icon={<Bank className="w-7 h-7 text-[#1a73e8]" weight="thin" />}
        label="Bank transfer"
        delay={0.25}
      />
      <ActionButton
        icon={<DeviceMobile className="w-7 h-7 text-[#1a73e8]" weight="thin" />}
        label="Mobile recharge"
        delay={0.3}
      />
    </div>
  );
}

// Feature Pill Component
function FeaturePill({
  icon,
  title,
  subtitle,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center gap-2 bg-white rounded-full px-3 py-2 border border-[#dadce0] min-w-[140px]"
    >
      <div className="w-8 h-8 rounded-full flex items-center justify-center">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[13px] text-[#202124] font-medium">{title}</span>
        <span className="text-[12px] text-[#5f6368]">{subtitle}</span>
      </div>
    </motion.div>
  );
}

// Feature Pills Row
function FeaturePills() {
  return (
    <div className="flex gap-2 px-4 pb-4 overflow-x-auto hide-scrollbar">
      <FeaturePill
        icon={
          <div className="w-8 h-8 rounded-full bg-[#e8f0fe] flex items-center justify-center">
            <WifiHigh className="w-4 h-4 text-[#1a73e8]" weight="thin" />
          </div>
        }
        title="Tap & Pay"
        subtitle="UPI"
        delay={0.35}
      />
      <FeaturePill
        icon={
          <div className="w-8 h-8 rounded-full bg-[#e8f5e9] flex items-center justify-center">
            <Stack className="w-4 h-4 text-[#34a853]" weight="thin" />
          </div>
        }
        title="UPI Lite"
        subtitle="₹0"
        delay={0.4}
      />
      <FeaturePill
        icon={
          <div className="w-8 h-8 rounded-full bg-[#fff8e1] flex items-center justify-center">
            <Trophy className="w-4 h-4 text-[#f9a825]" weight="thin" />
          </div>
        }
        title="Rewards"
        subtitle="New"
        delay={0.45}
      />
    </div>
  );
}

// Contact Avatar Component
function ContactAvatar({
  name,
  color,
  letter,
  image,
  hasNotification,
  delay,
}: {
  name: string;
  color: string;
  letter?: string;
  image?: string;
  hasNotification?: boolean;
  delay: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="flex flex-col items-center gap-2 w-[72px] action-btn"
    >
      <div className="relative">
        {image ? (
          <div
            className="w-14 h-14 rounded-full bg-cover bg-center"
            style={{ backgroundColor: color }}
          >
            <div className="w-full h-full rounded-full flex items-center justify-center text-white text-xl font-medium">
              {letter}
            </div>
          </div>
        ) : (
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl font-medium"
            style={{ backgroundColor: color }}
          >
            {letter}
          </div>
        )}
        {hasNotification && (
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#1a73e8] rounded-full border-2 border-white" />
        )}
      </div>
      <span className="text-[12px] text-[#202124] truncate w-full text-center">
        {name}
      </span>
    </motion.button>
  );
}

// People Section
function PeopleSection() {
  const contacts = [
    { name: "Riddhi", color: "#8d6e63", letter: "R", image: true },
    { name: "Test", color: "#673ab7", letter: "A", hasNotification: true, split: true },
    { name: "PANKAJ R...", color: "#607d8b", letter: "P" },
    { name: "SAGAR RA...", color: "#1a73e8", letter: "S" },
    { name: "ASHISH KU...", color: "#5f6368", letter: "A" },
    { name: "Roshan", color: "#e91e63", letter: "R" },
    { name: "RANI BHA...", color: "#7c4dff", letter: "R" },
  ];

  return (
    <div className="px-4 pt-2 pb-4">
      <h3 className="text-[18px] font-normal text-[#202124] mb-4">People</h3>
      <div className="grid grid-cols-4 gap-y-4">
        {contacts.map((contact, index) => (
          <ContactAvatar
            key={contact.name}
            name={contact.name}
            color={contact.color}
            letter={contact.letter}
            hasNotification={contact.hasNotification}
            delay={0.5 + index * 0.05}
          />
        ))}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-col items-center gap-2 w-[72px] action-btn"
        >
          <div className="w-14 h-14 rounded-full border-2 border-[#dadce0] flex items-center justify-center bg-white">
            <CaretDown className="w-6 h-6 text-[#1a73e8]" weight="thin" />
          </div>
          <span className="text-[12px] text-[#202124]">More</span>
        </motion.button>
      </div>
    </div>
  );
}

// Bottom Navigation
function BottomNav() {
  return (
    <div className="flex items-center justify-around py-3 bg-[#f8f9fa] border-t border-[#dadce0]">
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="flex flex-col items-center gap-1 px-6 py-1.5 rounded-full bg-[#d3e3fd]"
      >
        <House className="w-6 h-6 text-[#1a73e8]" weight="thin" />
        <span className="text-[12px] text-[#1a73e8] font-medium">Home</span>
      </motion.button>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.95 }}
        className="flex flex-col items-center gap-1 px-6 py-1.5"
      >
        <div className="w-6 h-6 flex items-center justify-center">
          <span className="text-[#5f6368] text-lg font-medium">₹</span>
        </div>
        <span className="text-[12px] text-[#5f6368]">Money</span>
      </motion.div>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="flex flex-col items-center gap-1 px-6 py-1.5"
      >
        <div className="w-6 h-6 rounded-full bg-[#673ab7] flex items-center justify-center">
          <span className="text-white text-[10px] font-medium">A</span>
        </div>
        <span className="text-[12px] text-[#5f6368]">You</span>
      </motion.button>
    </div>
  );
}

// iPhone Frame Component
function IPhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* iPhone outer frame */}
      <div
        className="relative bg-[#1a1a1a] rounded-[55px] p-[14px] shadow-2xl"
        style={{
          boxShadow:
            "0 50px 100px -20px rgba(0, 0, 0, 0.5), 0 30px 60px -30px rgba(0, 0, 0, 0.4), inset 0 0 0 2px #2a2a2a",
        }}
      >
        {/* Side buttons */}
        <div className="absolute -left-[3px] top-[120px] w-[3px] h-[30px] bg-[#2a2a2a] rounded-l-sm" />
        <div className="absolute -left-[3px] top-[170px] w-[3px] h-[60px] bg-[#2a2a2a] rounded-l-sm" />
        <div className="absolute -left-[3px] top-[240px] w-[3px] h-[60px] bg-[#2a2a2a] rounded-l-sm" />
        <div className="absolute -right-[3px] top-[180px] w-[3px] h-[80px] bg-[#2a2a2a] rounded-r-sm" />

        {/* Screen */}
        <div className="relative bg-white rounded-[42px] overflow-hidden w-[375px] h-[812px]">
          {/* Dynamic Island */}
          <div className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[126px] h-[34px] bg-black rounded-full z-50" />

          {/* Screen content */}
          <div className="h-full overflow-y-auto hide-scrollbar">{children}</div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full" />
        </div>
      </div>
    </div>
  );
}

// Activity Detail Page
function ActivityDetailPage({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-white z-40 overflow-y-auto hide-scrollbar"
    >
      <div className="pt-3">
        <StatusBar />
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-[#202124]" weight="thin" />
          </button>
          <span className="text-[18px] font-normal text-[#202124]">Behaviour & Patterns</span>
        </div>
      </div>

      {/* Grid */}
      <ActivityGrid />

      {/* Insight Card */}
      {/* Insight 1 - Grocery comparison */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mx-4 mt-4 rounded-2xl border border-[#dadce0] bg-[#f8f9fa] p-4"
      >
        <span className="text-[13px] text-[#5f6368] leading-relaxed block">
          This week&apos;s grocery spending was ₹2,800 vs your usual ₹1,200.
        </span>

        <div className="mt-3 rounded-xl bg-white border border-[#dadce0] overflow-hidden">
          <div className="px-3 py-2.5">
            <span className="text-[12px] text-[#5f6368] leading-relaxed block">
              Based on your usage data, this was since you hosted dinner this Friday.
            </span>
          </div>
          <div className="flex border-t border-[#dadce0]">
            <button className="flex-1 h-9 bg-[#e8f5e9] flex items-center justify-center border-r border-[#dadce0]">
              <Check className="w-3.5 h-3.5 text-[#a5d6a7]" weight="thin" />
            </button>
            <button className="flex-1 h-9 bg-[#fce4ec] flex items-center justify-center">
              <X className="w-3.5 h-3.5 text-[#ef9a9a]" weight="thin" />
            </button>
          </div>
        </div>
      </motion.div>


      {/* Week Title */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="mx-4 mt-5"
      >
        <span className="text-[16px] font-medium text-[#202124]">Week 1, February</span>
      </motion.div>

      {/* Routine Spending Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="mx-4 mt-3 rounded-2xl border border-[#dadce0] overflow-hidden"
      >
        <div className="px-4 py-3 bg-[#f8f9fa] border-b border-[#dadce0]">
          <span className="text-[13px] font-medium text-[#202124]">Routine spending</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#dadce0]">
              <th className="text-[11px] text-[#5f6368] font-medium text-left px-4 py-2"></th>
              <th className="text-[11px] text-[#5f6368] font-medium text-right px-4 py-2">Range</th>
              <th className="text-[11px] text-[#5f6368] font-medium text-right px-4 py-2">This week</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#eeeeee]">
              <td className="text-[13px] text-[#202124] px-4 py-2.5">Food</td>
              <td className="text-[13px] text-[#5f6368] text-right px-4 py-2.5">₹800–1,200</td>
              <td className="text-[13px] text-[#202124] text-right px-4 py-2.5 font-medium">₹1,450</td>
            </tr>
            <tr className="border-b border-[#eeeeee]">
              <td className="text-[13px] text-[#202124] px-4 py-2.5">Uber/Ola/Gas</td>
              <td className="text-[13px] text-[#5f6368] text-right px-4 py-2.5">₹500–700</td>
              <td className="text-[13px] text-[#202124] text-right px-4 py-2.5 font-medium">₹620</td>
            </tr>
            <tr>
              <td className="text-[13px] text-[#202124] px-4 py-2.5">Groceries</td>
              <td className="text-[13px] text-[#5f6368] text-right px-4 py-2.5">₹1,000–2,000</td>
              <td className="text-[13px] text-[#202124] text-right px-4 py-2.5 font-medium">₹1,800</td>
            </tr>
          </tbody>
        </table>
      </motion.div>

      {/* Non-Routine Spending Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
        className="mx-4 mt-3 rounded-2xl border border-[#dadce0] overflow-hidden"
      >
        <div className="px-4 py-3 bg-[#f8f9fa] border-b border-[#dadce0]">
          <span className="text-[13px] font-medium text-[#202124]">Non-routine spending</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#dadce0]">
              <th className="text-[11px] text-[#5f6368] font-medium text-left px-4 py-2">Date</th>
              <th className="text-[11px] text-[#5f6368] font-medium text-left px-4 py-2">Merchant</th>
              <th className="text-[11px] text-[#5f6368] font-medium text-right px-4 py-2">Spend</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[#eeeeee]">
              <td className="text-[12px] text-[#5f6368] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: "rgba(255, 100, 100, 0.85)" }} />
                  1 Feb
                </div>
              </td>
              <td className="text-[13px] text-[#202124] px-4 py-2.5">ABC Cafe</td>
              <td className="text-[13px] text-[#202124] text-right px-4 py-2.5 font-medium">₹650</td>
            </tr>
            <tr className="border-b border-[#eeeeee]">
              <td className="text-[12px] text-[#5f6368] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: "rgba(80, 150, 255, 0.85)" }} />
                  2 Feb
                </div>
              </td>
              <td className="text-[13px] text-[#202124] px-4 py-2.5">Phoenix Mall</td>
              <td className="text-[13px] text-[#202124] text-right px-4 py-2.5 font-medium">₹3,200</td>
            </tr>
            <tr>
              <td className="text-[12px] text-[#5f6368] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: "rgba(60, 190, 110, 0.85)" }} />
                  3 Feb
                </div>
              </td>
              <td className="text-[13px] text-[#202124] px-4 py-2.5">XYZ Restaurant</td>
              <td className="text-[13px] text-[#202124] text-right px-4 py-2.5 font-medium">₹1,120</td>
            </tr>
          </tbody>
        </table>
      </motion.div>

      <div className="h-8" />
    </motion.div>
  );
}

// Main Component
export default function Solution1() {
  const [showActivityDetail, setShowActivityDetail] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <IPhoneFrame>
        <div className="bg-white min-h-full pt-[12px]">
          <StatusBar />
          <SearchBar />
          <div onClick={() => setShowActivityDetail(true)} className="cursor-pointer">
            <ActivityGrid />
          </div>
          <ActionButtons />
          <FeaturePills />
          <PeopleSection />
          <div className="h-20" /> {/* Spacer for bottom nav */}
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNav />
        </div>
        <AnimatePresence>
          {showActivityDetail && (
            <ActivityDetailPage onBack={() => setShowActivityDetail(false)} />
          )}
        </AnimatePresence>
      </IPhoneFrame>
    </motion.div>
  );
}
