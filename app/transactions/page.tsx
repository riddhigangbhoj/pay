"use client";

import { motion } from "motion/react";
import { CaretLeft, CaretDown, DotsThreeVertical, WifiHigh } from "@phosphor-icons/react";
import Link from "next/link";

// Status Bar Component
function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 py-2 bg-white">
      <span className="text-[15px] font-semibold text-black">8:34</span>
      <div className="flex items-center gap-1">
        <div className="flex gap-0.5">
          <div className="w-[3px] h-2.5 bg-black rounded-sm" />
          <div className="w-[3px] h-2.5 bg-black rounded-sm" />
          <div className="w-[3px] h-3.5 bg-black rounded-sm" />
          <div className="w-[3px] h-3.5 bg-black/30 rounded-sm" />
        </div>
        <WifiHigh className="w-4 h-4 text-black ml-1" weight="thin" />
        <div className="flex items-center ml-1 bg-[#ffd60a] rounded-sm px-1">
          <span className="text-[10px] font-bold text-black">19</span>
        </div>
      </div>
    </div>
  );
}

// Search Header
function SearchHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-4 py-3 bg-white"
    >
      <div className="flex items-center gap-3 flex-1">
        <Link href="/money">
          <CaretLeft className="w-6 h-6 text-[#5f6368]" weight="thin" />
        </Link>
        <span className="text-[16px] text-[#5f6368]">Search transactions</span>
      </div>
      <button className="p-2">
        <DotsThreeVertical className="w-5 h-5 text-[#5f6368]" weight="thin" />
      </button>
    </motion.div>
  );
}

// Filter Chip Component
function FilterChip({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      className="flex items-center gap-1.5 px-4 py-2 border border-[#dadce0] rounded-lg bg-white"
    >
      <span className="text-[14px] text-[#3c4043]">{label}</span>
      <CaretDown className="w-4 h-4 text-[#5f6368]" weight="thin" />
    </motion.button>
  );
}

// Filters Row
function FiltersRow() {
  return (
    <div className="flex gap-2 px-4 py-3 bg-white overflow-x-auto hide-scrollbar">
      <FilterChip label="Status" delay={0.1} />
      <FilterChip label="Payment method" delay={0.15} />
      <FilterChip label="Date" delay={0.2} />
    </div>
  );
}

// Month Header
function MonthHeader({
  year,
  month,
  total,
  delay,
}: {
  year: string;
  month: string;
  total: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex items-end justify-between px-4 py-4 bg-[#f8f9fa]"
    >
      <div>
        <p className="text-[12px] text-[#5f6368] mb-0.5">{year}</p>
        <h2 className="text-[22px] text-[#202124] font-normal">{month}</h2>
      </div>
      <span className="text-[18px] text-[#202124] font-medium">₹{total}</span>
    </motion.div>
  );
}

// Transaction Item Component
function TransactionItem({
  name,
  date,
  amount,
  color,
  letter,
  isAmazon,
  delay,
}: {
  name: string;
  date: string;
  amount: string;
  color: string;
  letter: string;
  isAmazon?: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between py-4 px-4 bg-white border-b border-[#f1f3f4] last:border-b-0"
    >
      <div className="flex items-center gap-4">
        {isAmazon ? (
          <div className="w-12 h-12 rounded-full bg-white border border-[#dadce0] flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 40 40" className="w-10 h-10">
              <text
                x="50%"
                y="45%"
                dominantBaseline="middle"
                textAnchor="middle"
                fill="#232f3e"
                fontSize="10"
                fontWeight="500"
                fontFamily="system-ui"
              >
                pay
              </text>
              <path
                d="M10 26 Q20 30 30 26"
                stroke="#ff9900"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : (
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-medium"
            style={{ backgroundColor: color }}
          >
            {letter}
          </div>
        )}
        <div>
          <p className="text-[15px] text-[#202124] font-medium leading-tight">
            {name}
          </p>
          <p className="text-[13px] text-[#5f6368] mt-0.5">{date}</p>
        </div>
      </div>
      <span className="text-[15px] text-[#202124]">₹{amount}</span>
    </motion.div>
  );
}

// iPhone Frame Component
function IPhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div
        className="relative bg-[#1a1a1a] rounded-[55px] p-3.5 shadow-2xl"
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
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[126px] h-[34px] bg-black rounded-full z-50" />

          {/* Screen content */}
          <div className="h-full overflow-y-auto hide-scrollbar">{children}</div>

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-black rounded-full" />
        </div>
      </div>
    </div>
  );
}

// Transaction data
const transactions = [
  {
    name: "CALIFORNIA BURRITO",
    date: "30 January",
    amount: "162",
    color: "#9c27b0",
    letter: "C",
  },
  {
    name: "TATA STARBUCKS PRIVATE LIMITED",
    date: "30 January",
    amount: "200",
    color: "#00897b",
    letter: "T",
  },
  {
    name: "Swiggy Limited",
    date: "30 January",
    amount: "337",
    color: "#9c27b0",
    letter: "S",
  },
  {
    name: "Amazon Pay",
    date: "30 January",
    amount: "51.45",
    color: "",
    letter: "",
    isAmazon: true,
  },
  {
    name: "BAVISHA BAKERY",
    date: "28 January",
    amount: "50",
    color: "#1565c0",
    letter: "B",
  },
  {
    name: "BAVISHA BAKERY",
    date: "28 January",
    amount: "50",
    color: "#1565c0",
    letter: "B",
  },
  {
    name: "SWIGGY INSTAMART",
    date: "28 January",
    amount: "512",
    color: "#e91e63",
    letter: "S",
  },
  {
    name: "AVIGHNA FAST FOODS",
    date: "27 January",
    amount: "95",
    color: "#7c4dff",
    letter: "A",
  },
];

// Main Transactions Page
export default function TransactionsPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#c9d6df] via-[#e2e2e2] to-[#d4d4d4] p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <IPhoneFrame>
          <div className="bg-white min-h-full pt-[50px]">
            <StatusBar />
            <SearchHeader />
            <FiltersRow />
            <MonthHeader
              year="2026"
              month="January"
              total="56,613.45"
              delay={0.25}
            />

            {/* Transaction List */}
            <div className="bg-white">
              {transactions.map((tx, index) => (
                <TransactionItem
                  key={`${tx.name}-${index}`}
                  name={tx.name}
                  date={tx.date}
                  amount={tx.amount}
                  color={tx.color}
                  letter={tx.letter}
                  isAmazon={tx.isAmazon}
                  delay={0.3 + index * 0.05}
                />
              ))}
            </div>

            {/* Bottom padding */}
            <div className="h-16" />
          </div>
        </IPhoneFrame>
      </motion.div>
    </div>
  );
}
