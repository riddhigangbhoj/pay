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
  CaretRight,
  House,
  Trophy,
  ArrowLeft,
  ForkKnife,
  Car,
  ShoppingBag,
  FilmSlate,
  Lightning,
  FirstAid,
  Stack,
} from "@phosphor-icons/react";

// Spending data
const spendingCategories = [
  { name: "Food & Dining", icon: ForkKnife, amount: 4250, color: "#ea4335", pct: 34 },
  { name: "Travel", icon: Car, amount: 2180, color: "#4285f4", pct: 17 },
  { name: "Shopping", icon: ShoppingBag, amount: 3100, color: "#fbbc04", pct: 25 },
  { name: "Entertainment", icon: FilmSlate, amount: 1450, color: "#34a853", pct: 12 },
  { name: "Bills & Utilities", icon: Lightning, amount: 980, color: "#a142f4", pct: 8 },
  { name: "Health", icon: FirstAid, amount: 540, color: "#ff6d01", pct: 4 },
];

const transactions = [
  { merchant: "Swiggy", category: "Food & Dining", amount: 486, date: "Today", time: "1:32 PM", color: "#ea4335" },
  { merchant: "Uber", category: "Travel", amount: 342, date: "Today", time: "10:15 AM", color: "#4285f4" },
  { merchant: "Zara", category: "Shopping", amount: 2100, date: "Yesterday", time: "6:45 PM", color: "#fbbc04" },
  { merchant: "Starbucks", category: "Food & Dining", amount: 650, date: "Yesterday", time: "3:20 PM", color: "#ea4335" },
  { merchant: "BookMyShow", category: "Entertainment", amount: 450, date: "Yesterday", time: "11:00 AM", color: "#34a853" },
  { merchant: "Ola", category: "Travel", amount: 238, date: "1 Feb", time: "9:30 PM", color: "#4285f4" },
  { merchant: "McDonald's", category: "Food & Dining", amount: 380, date: "1 Feb", time: "8:15 PM", color: "#ea4335" },
  { merchant: "Electricity Bill", category: "Bills & Utilities", amount: 980, date: "1 Feb", time: "12:00 PM", color: "#a142f4" },
  { merchant: "Amazon", category: "Shopping", amount: 1000, date: "31 Jan", time: "4:50 PM", color: "#fbbc04" },
  { merchant: "Practo", category: "Health", amount: 540, date: "31 Jan", time: "10:00 AM", color: "#ff6d01" },
  { merchant: "Domino's", category: "Food & Dining", amount: 734, date: "30 Jan", time: "9:10 PM", color: "#ea4335" },
  { merchant: "Netflix", category: "Entertainment", amount: 499, date: "30 Jan", time: "12:00 AM", color: "#34a853" },
  { merchant: "Rapido", category: "Travel", amount: 160, date: "29 Jan", time: "7:45 PM", color: "#4285f4" },
  { merchant: "Chai Point", category: "Food & Dining", amount: 180, date: "29 Jan", time: "4:00 PM", color: "#ea4335" },
];

const totalSpend = spendingCategories.reduce((s, c) => s + c.amount, 0);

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

// Spending Summary Bar (replaces PromoBanner)
function SpendingBar({ onTap }: { onTap: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      onClick={onTap}
      className="mx-4 rounded-2xl bg-[#f8f9fa] border border-[#e8eaed] p-3.5 cursor-pointer active:scale-[0.98] transition-transform"
    >
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[13px] font-medium text-[#202124]">This week</span>
        <div className="flex items-center gap-1">
          <span className="text-[13px] text-[#5f6368]">₹{totalSpend.toLocaleString("en-IN")}</span>
          <CaretRight className="w-3.5 h-3.5 text-[#5f6368]" weight="bold" />
        </div>
      </div>
      {/* Stacked bar */}
      <div className="flex h-[10px] rounded-full overflow-hidden gap-[2px]">
        {spendingCategories.map((cat) => (
          <motion.div
            key={cat.name}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            className="h-full rounded-full origin-left"
            style={{ backgroundColor: cat.color, flex: cat.pct }}
          />
        ))}
      </div>
      {/* Legend dots */}
      <div className="flex items-center gap-3 mt-2.5 overflow-x-auto hide-scrollbar">
        {spendingCategories.slice(0, 4).map((cat) => (
          <div key={cat.name} className="flex items-center gap-1 shrink-0">
            <div className="w-[6px] h-[6px] rounded-full" style={{ backgroundColor: cat.color }} />
            <span className="text-[10px] text-[#5f6368]">{cat.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Spending Detail Page (Screen Time style)
function SpendingDetailPage({ onBack }: { onBack: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredTransactions = selectedCategory
    ? transactions.filter((t) => t.category === selectedCategory)
    : transactions;

  // Group transactions by date
  const grouped: Record<string, typeof transactions> = {};
  for (const t of filteredTransactions) {
    if (!grouped[t.date]) grouped[t.date] = [];
    grouped[t.date].push(t);
  }

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="absolute inset-0 bg-[#f8f9fa] z-40 overflow-y-auto hide-scrollbar"
    >
      <div className="pt-3 bg-white">
        <StatusBar />
        <div className="flex items-center gap-3 px-4 py-3">
          <button onClick={onBack} className="w-10 h-10 flex items-center justify-center">
            <ArrowLeft className="w-5 h-5 text-[#202124]" weight="thin" />
          </button>
          <span className="text-[18px] font-normal text-[#202124]">Spending</span>
        </div>
      </div>

      {/* Total + stacked bar */}
      <div className="bg-white px-4 pb-4">
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-[32px] font-light text-[#202124] tracking-tight">
            ₹{totalSpend.toLocaleString("en-IN")}
          </span>
        </div>
        <span className="text-[13px] text-[#5f6368]">29 Jan – 4 Feb</span>

        {/* Big stacked bar */}
        <div className="flex h-[14px] rounded-full overflow-hidden gap-[2px] mt-4">
          {spendingCategories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: "easeOut" }}
              className="h-full rounded-full origin-left cursor-pointer"
              style={{
                backgroundColor: cat.color,
                flex: cat.pct,
                opacity: selectedCategory && selectedCategory !== cat.name ? 0.25 : 1,
              }}
              onClick={() =>
                setSelectedCategory(selectedCategory === cat.name ? null : cat.name)
              }
            />
          ))}
        </div>
      </div>

      {/* Category breakdown */}
      <div className="mt-2 bg-white">
        <div className="px-4 py-3">
          <span className="text-[13px] font-medium text-[#5f6368] uppercase tracking-wide">
            Categories
          </span>
        </div>
        {spendingCategories.map((cat, i) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.name;
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.04 }}
              onClick={() =>
                setSelectedCategory(isSelected ? null : cat.name)
              }
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${
                isSelected ? "bg-[#e8f0fe]" : "active:bg-[#f1f3f4]"
              }`}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: cat.color + "18" }}
              >
                <Icon className="w-[18px] h-[18px]" style={{ color: cat.color }} weight="fill" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[14px] text-[#202124] block">{cat.name}</span>
              </div>
              {/* Mini proportion bar */}
              <div className="w-[60px] h-[4px] rounded-full bg-[#e8eaed] overflow-hidden mr-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.pct}%` }}
                  transition={{ delay: 0.3 + i * 0.04, duration: 0.5 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
              </div>
              <span className="text-[14px] text-[#202124] font-medium tabular-nums w-[60px] text-right">
                ₹{cat.amount.toLocaleString("en-IN")}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Transaction list */}
      <div className="mt-2 bg-white pb-8">
        <div className="px-4 py-3 flex items-center justify-between">
          <span className="text-[13px] font-medium text-[#5f6368] uppercase tracking-wide">
            {selectedCategory ? selectedCategory : "All transactions"}
          </span>
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-[12px] text-[#1a73e8] font-medium"
            >
              Clear
            </button>
          )}
        </div>
        {Object.entries(grouped).map(([date, txns], gi) => (
          <div key={date}>
            <div className="px-4 pt-2 pb-1">
              <span className="text-[11px] font-medium text-[#5f6368] uppercase">
                {date}
              </span>
            </div>
            {txns.map((tx, ti) => (
              <motion.div
                key={`${tx.merchant}-${ti}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + gi * 0.06 + ti * 0.03 }}
                className="flex items-center gap-3 px-4 py-3"
              >
                <div
                  className="w-[4px] h-8 rounded-full shrink-0"
                  style={{ backgroundColor: tx.color }}
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[14px] text-[#202124] block truncate">
                    {tx.merchant}
                  </span>
                  <span className="text-[11px] text-[#5f6368]">{tx.time}</span>
                </div>
                <span className="text-[14px] text-[#202124] font-medium tabular-nums">
                  -₹{tx.amount.toLocaleString("en-IN")}
                </span>
              </motion.div>
            ))}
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

// Main Component
export default function Solution2() {
  const [showSpendingDetail, setShowSpendingDetail] = useState(false);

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
          <SpendingBar onTap={() => setShowSpendingDetail(true)} />
          <ActionButtons />
          <FeaturePills />
          <PeopleSection />
          <div className="h-20" /> {/* Spacer for bottom nav */}
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <BottomNav />
        </div>
        <AnimatePresence>
          {showSpendingDetail && (
            <SpendingDetailPage onBack={() => setShowSpendingDetail(false)} />
          )}
        </AnimatePresence>
      </IPhoneFrame>
    </motion.div>
  );
}
