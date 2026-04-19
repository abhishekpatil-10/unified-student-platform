import { useState } from "react";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { api } from "../lib/api";

export default function EducationLoan() {
  const [loanAmount, setLoanAmount] = useState("");
  const [banks, setBanks] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  const checkLoan = async () => {
    try {
      const res = await api.getLoans(Number(loanAmount));

      if (res.loan_required) {

        // 🔥 OVERRIDE WITH POONAWALLA-FOCUSED OPTIONS
        setBanks([
          {
            name: "Poonawalla Fincorp Education Loan",
            interestRate: "Starting from 8.5%",
            maxAmount: "Up to ₹1.5 Cr",
            description: "Flexible repayment with quick approval",
          },
          {
            name: "Instant Eligibility Check",
            interestRate: "AI-based approval",
            maxAmount: "Get result in 2 mins",
            description: "Check your loan approval probability instantly",
          },
          {
            name: "Smart Loan Recommendation",
            interestRate: "Personalized plan",
            maxAmount: "Based on your profile",
            description: "Optimized loan based on your career prediction",
          }
        ]);

        setMessage("");
      } else {
        setBanks([]);
        setMessage(res.message || "Loan may not be required for this amount");
      }

    } catch (err) {
      console.error(err);
      setMessage("Error connecting to backend");
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">
            💰 Education Loan Assistant
          </h1>
          <p className="text-gray-400">
            Get instant loan recommendations powered by AI
          </p>
        </div>

        {/* INPUT */}
        <GlassCard className="p-6 mb-8">

          <label className="block mb-2 text-sm">
            Enter Required Loan Amount
          </label>

          <input
            type="number"
            placeholder="₹10,00,000"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            className="w-full p-3 rounded-xl bg-gray-800 mb-4"
          />

          <GradientButton onClick={checkLoan} className="w-full">
            Check Loan Options
          </GradientButton>

        </GlassCard>

        {/* MESSAGE */}
        {message && (
          <GlassCard className="p-4 mb-6 text-center">
            {message}
          </GlassCard>
        )}

        {/* LOAN CARDS */}
        <div className="grid md:grid-cols-3 gap-6">
          {banks.map((bank, index) => (
            <GlassCard key={index} className="p-6 hover:scale-105 transition-transform">

              <h3 className="mb-2 font-semibold text-lg">{bank.name}</h3>

              <p className="text-sm text-gray-400 mb-2">
                {bank.description}
              </p>

              <p className="text-sm">
                💸 Interest: {bank.interestRate}
              </p>

              <p className="text-sm mb-3">
                📊 Max Amount: {bank.maxAmount}
              </p>

              <GradientButton className="mt-4 w-full">
                Apply Now
              </GradientButton>

            </GlassCard>
          ))}
        </div>

      </div>
    </div>
  );
}