"use client";

import { motion } from "motion/react";
import { CaretRight, DotsThreeVertical, House, WifiHigh } from "@phosphor-icons/react";
import Link from "next/link";

// Status Bar Component
function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 py-2 absolute top-0 left-0 right-0 z-20">
      <span className="text-[15px] font-semibold text-black">8:33</span>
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

// Hero Banner with illustration
function HeroBanner() {
  return (
    <div className="relative h-[180px] bg-gradient-to-b from-[#e0f4f4] via-[#d4eeee] to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-12 left-1/3 w-8 h-8 rounded-full bg-[#ffecd2] opacity-80" />

      {/* City skyline silhouette */}
      <div className="absolute bottom-8 left-8 flex gap-1 opacity-30">
        <div className="w-4 h-16 bg-[#90caf9] rounded-t" />
        <div className="w-6 h-24 bg-[#90caf9] rounded-t" />
        <div className="w-4 h-20 bg-[#90caf9] rounded-t" />
        <div className="w-8 h-28 bg-[#90caf9] rounded-t" />
        <div className="w-5 h-14 bg-[#90caf9] rounded-t" />
      </div>

      {/* More menu */}
      <button className="absolute top-14 right-4 p-2">
        <DotsThreeVertical className="w-5 h-5 text-[#5f6368]" weight="thin" />
      </button>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-8 left-4 text-[28px] font-normal text-[#202124]"
      >
        Money
      </motion.h1>

      {/* Person illustration */}
      <div className="absolute bottom-0 right-8">
        <div className="relative w-16 h-20">
          <div className="absolute bottom-0 w-10 h-8 bg-[#ffc107] rounded-full" />
          <div className="absolute bottom-6 left-1 w-8 h-8 bg-[#ffcc80] rounded-full" />
          <div className="absolute bottom-4 right-0 w-4 h-6 bg-[#4fc3f7] rounded" />
        </div>
      </div>
    </div>
  );
}

// Bank Account Row
function BankAccountRow({
  logo,
  bankName,
  accountNumber,
  accountType,
  delay,
}: {
  logo: React.ReactNode;
  bankName: string;
  accountNumber: string;
  accountType: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between py-4 px-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100">
          {logo}
        </div>
        <div>
          <p className="text-[15px] text-[#202124] font-medium">
            {bankName} ••••{accountNumber}
          </p>
          <p className="text-[13px] text-[#5f6368]">{accountType}</p>
        </div>
      </div>
      <button className="text-[#1a73e8] text-[14px] font-medium">
        Check balance
      </button>
    </motion.div>
  );
}

// ICICI Bank Logo
function ICICILogo() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <circle cx="20" cy="20" r="18" fill="#B02A1A" />
      <path
        d="M12 20c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="20" cy="20" r="3" fill="#FF6B35" />
    </svg>
  );
}

// PNB Logo
function PNBLogo() {
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8">
      <text
        x="50%"
        y="55%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="#7B1FA2"
        fontSize="24"
        fontWeight="bold"
        fontFamily="serif"
      >
        ५
      </text>
    </svg>
  );
}

// CIBIL Score Widget
function CIBILScore({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between py-4 px-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full flex items-center justify-center relative">
          {/* Circular gauge */}
          <svg viewBox="0 0 40 40" className="w-10 h-10">
            <circle
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="#e0e0e0"
              strokeWidth="4"
            />
            <circle
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="url(#cibilGradient)"
              strokeWidth="4"
              strokeDasharray="75 25"
              strokeLinecap="round"
              transform="rotate(-90 20 20)"
            />
            <defs>
              <linearGradient id="cibilGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f44336" />
                <stop offset="50%" stopColor="#ffc107" />
                <stop offset="100%" stopColor="#4caf50" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute w-2 h-2 bg-[#1a73e8] rounded-full" style={{ top: '8px', left: '50%', transform: 'translateX(-50%)' }} />
        </div>
        <div>
          <p className="text-[15px] text-[#202124] font-medium">CIBIL score</p>
          <p className="text-[13px] text-[#5f6368]">New score available</p>
        </div>
      </div>
      <button className="text-[#1a73e8] text-[14px] font-medium">Check</button>
    </motion.div>
  );
}

// Credit Card Component
function CreditCard({
  icon,
  title,
  description,
  badge,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-[#f8f9fa] rounded-2xl p-4 flex-1 relative"
    >
      {badge && (
        <span className="absolute top-3 right-3 bg-[#e6f4ea] text-[#137333] text-[11px] font-medium px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
      <div className="mb-3">{icon}</div>
      <h3 className="text-[15px] text-[#202124] font-medium mb-1">{title}</h3>
      <p className="text-[13px] text-[#5f6368] mb-3">{description}</p>
      <button className="text-[#1a73e8] text-[14px] font-medium">Apply</button>
    </motion.div>
  );
}

// Money Bag Icon
function MoneyBagIcon() {
  return (
    <div className="w-12 h-12 rounded-full bg-[#fff8e1] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-6 h-6">
        <circle cx="12" cy="14" r="8" fill="#ffc107" />
        <path d="M10 6h4l1 3H9l1-3z" fill="#ffa000" />
        <text x="12" y="17" textAnchor="middle" fill="#5d4037" fontSize="8" fontWeight="bold">₹</text>
      </svg>
    </div>
  );
}

// Credit Card Icon
function CreditCardIcon() {
  return (
    <div className="w-12 h-12 rounded-full bg-[#fce4ec] flex items-center justify-center">
      <svg viewBox="0 0 24 24" className="w-6 h-6">
        <rect x="3" y="6" width="18" height="12" rx="2" fill="#ad1457" />
        <rect x="3" y="9" width="18" height="3" fill="#880e4f" />
        <rect x="6" y="14" width="4" height="2" rx="0.5" fill="#f8bbd9" />
        <rect x="11" y="14" width="4" height="2" rx="0.5" fill="#f8bbd9" />
      </svg>
    </div>
  );
}

// Transaction Item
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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="flex items-center justify-between py-3 px-4"
    >
      <div className="flex items-center gap-3">
        {isAmazon ? (
          <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center">
            <span className="text-[10px] text-[#ff9900] font-medium" style={{ fontFamily: 'system-ui' }}>pay</span>
          </div>
        ) : (
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg font-medium"
            style={{ backgroundColor: color }}
          >
            {letter}
          </div>
        )}
        <div>
          <p className="text-[14px] text-[#202124] font-medium">{name}</p>
          <p className="text-[12px] text-[#5f6368]">{date}</p>
        </div>
      </div>
      <span className="text-[15px] text-[#202124]">₹{amount}</span>
    </motion.div>
  );
}

// Bottom Navigation
function BottomNav() {
  return (
    <div className="flex items-center justify-around py-3 bg-[#f8f9fa] border-t border-[#dadce0]">
      <Link href="/" className="flex flex-col items-center gap-1 px-6 py-1.5">
        <House className="w-6 h-6 text-[#5f6368]" weight="thin" />
        <span className="text-[12px] text-[#5f6368]">Home</span>
      </Link>
      <button className="flex flex-col items-center gap-1 px-6 py-1.5 rounded-full bg-[#d3e3fd]">
        <div className="w-6 h-6 flex items-center justify-center">
          <span className="text-[#1a73e8] text-lg font-semibold">₹</span>
        </div>
        <span className="text-[12px] text-[#1a73e8] font-medium">Money</span>
      </button>
      <button className="flex flex-col items-center gap-1 px-6 py-1.5">
        <div className="w-6 h-6 rounded-full bg-[#673ab7] flex items-center justify-center">
          <span className="text-white text-[10px] font-medium">A</span>
        </div>
        <span className="text-[12px] text-[#5f6368]">You</span>
      </button>
    </div>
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
        <div className="absolute -left-[3px] top-30 w-[3px] h-7.5 bg-[#2a2a2a] rounded-l-sm" />
        <div className="absolute -left-[3px] top-[170px] w-[3px] h-15 bg-[#2a2a2a] rounded-l-sm" />
        <div className="absolute -left-[3px] top-60 w-[3px] h-15 bg-[#2a2a2a] rounded-l-sm" />
        <div className="absolute -right-[3px] top-45 w-[3px] h-20 bg-[#2a2a2a] rounded-r-sm" />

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

// Transactions data
const transactions = [
  { name: "CALIFORNIA BURRITO", date: "30 January", amount: "162", color: "#9c27b0", letter: "C" },
  { name: "TATA STARBUCKS PRIVATE LIMITED", date: "30 January", amount: "200", color: "#00897b", letter: "T" },
  { name: "Swiggy Limited", date: "30 January", amount: "337", color: "#9c27b0", letter: "S" },
  { name: "Amazon Pay", date: "30 January", amount: "51.45", color: "", letter: "", isAmazon: true },
  { name: "BAVISHA BAKERY", date: "28 January", amount: "50", color: "#1565c0", letter: "B" },
];

// Main Money Page Component
export default function MoneyPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#c9d6df] via-[#e2e2e2] to-[#d4d4d4] p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <IPhoneFrame>
          <div className="bg-white min-h-full relative">
            <StatusBar />
            <HeroBanner />

            {/* Bank Accounts */}
            <div className="bg-white">
              <BankAccountRow
                logo={<ICICILogo />}
                bankName="ICICI Bank"
                accountNumber="0421"
                accountType="Savings account"
                delay={0.1}
              />
              <BankAccountRow
                logo={<PNBLogo />}
                bankName="Punjab National Bank"
                accountNumber="8882"
                accountType="Savings account"
                delay={0.15}
              />
              <CIBILScore delay={0.2} />
            </div>

            {/* Credit Section */}
            <div className="px-4 py-4">
              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="text-[20px] text-[#202124] mb-4"
              >
                Credit for you
              </motion.h2>
              <div className="flex gap-3">
                <CreditCard
                  icon={<MoneyBagIcon />}
                  title="Personal loan"
                  description="Up to ₹10 lakh, instant approval"
                  delay={0.3}
                />
                <CreditCard
                  icon={<CreditCardIcon />}
                  title="Credit card"
                  description="Save up to ₹12,000 yearly"
                  badge="₹0 joining fee"
                  delay={0.35}
                />
              </div>
            </div>

            {/* Transaction History */}
            <div className="px-4 py-2">
              <div className="flex items-center justify-between mb-2">
                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-[20px] text-[#202124]"
                >
                  Transaction history
                </motion.h2>
                <Link href="/transactions">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-1 text-[#1a73e8] text-[14px] font-medium"
                >
                  See all
                  <CaretRight className="w-4 h-4" weight="thin" />
                </motion.div>
              </Link>
              </div>

              {transactions.map((tx, index) => (
                <TransactionItem
                  key={tx.name}
                  name={tx.name}
                  date={tx.date}
                  amount={tx.amount}
                  color={tx.color}
                  letter={tx.letter}
                  isAmazon={tx.isAmazon}
                  delay={0.45 + index * 0.05}
                />
              ))}
            </div>

            <div className="h-24" />
          </div>

          <div className="absolute bottom-0 left-0 right-0">
            <BottomNav />
          </div>
        </IPhoneFrame>
      </motion.div>
    </div>
  );
}
