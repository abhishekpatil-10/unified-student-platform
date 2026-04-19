import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { api } from "../lib/api";

export default function OpportunitiesHub() {
  const [activeTab, setActiveTab] = useState<"abroad" | "india">("abroad");
  const [data, setData] = useState<any>({ abroad: [], india: [] });

  useEffect(() => {
    api.getOpportunities()
      .then((res: any) => {
        console.log("Opportunities:", res);
        setData(res);
      })
      .catch((err) => console.error(err));
  }, []);

  const currentData = activeTab === "abroad" ? data.abroad : data.india;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-2">
            🎓 Study Opportunities
          </h1>
          <p className="text-gray-400">
            Explore universities and plan your education journey
          </p>
        </div>

        {/* TABS */}
        <div className="flex justify-center gap-4 mb-8">
          {["abroad", "india"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-xl ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-400"
              }`}
            >
              {tab === "abroad" ? "Study Abroad 🌍" : "Study in India 🇮🇳"}
            </button>
          ))}
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-6">
          {currentData.map((uni: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GlassCard className="p-6">

                <h3 className="text-lg font-semibold mb-1">
                  {uni.university || uni.University || uni.institution || "University"}
                </h3>

                <p className="text-sm text-gray-400 mb-2">
                  {uni.country || "Abroad"}
                </p>

                <p className="text-sm">
                  💰 Fees: ₹{
                        uni.fees ||
                        uni["fees (Lakh/year)"] ||
                        uni["Tuition (₹/year)"] ||
                        "N/A"
                      }
                </p>

                <p className="text-sm">
                  📊 ROI: {uni.roi || "N/A"}
                </p>

                {/* 🔥 Loan Trigger */}
                {uni.loan_required && (
                  <div className="mt-3 text-sm text-green-400">
                    💰 Loan Required
                  </div>
                )}

                <GradientButton className="mt-4 w-full">
                  Get Loan Assistance
                </GradientButton>

              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}