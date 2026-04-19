import { useState } from "react";
import { motion } from "motion/react";
import { Brain, TrendingUp, Target } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { api } from "../lib/api";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export default function CareerIntelligenceEngine() {
  const [formData, setFormData] = useState({
    skills: "",
    interests: "",
    cgpa: "",
    goals: "",
  });

  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [summary, setSummary] = useState("");
  const [accuracy, setAccuracy] = useState<number | null>(null);

  const [careerPredictions, setCareerPredictions] = useState<any[]>([]);
  const [universities, setUniversities] = useState<any[]>([]);

  const { user } = useAuth();

  // 🔮 SUBMIT HANDLER
  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    console.log("🚀 Sending request...");

    const response = await api.predictor(formData);

    console.log("✅ API RESPONSE:", response);

    // ✅ Update UI FIRST (important)
    setCareerPredictions(response.careers || []);
    setSummary(response.summary || "");
    setAccuracy(response.accuracy || null);
    setUniversities(response.universities || []);

    setShowResults(true); // 🔥 MOVE THIS UP (CRITICAL FIX)

    // 🔥 SAVE TO FIRESTORE (NON-BLOCKING)
    if (user) {
      addDoc(collection(db, "predictions"), {
        userId: user.uid,
        email: user.email,
        formData: formData,
        careers: response.careers || [],
        universities: response.universities || [],
        summary: response.summary || "",
        accuracy: response.accuracy || null,
        createdAt: serverTimestamp(),
      })
        .then(() => console.log("✅ Saved to Firestore"))
        .catch((err) => console.error("❌ Firestore Error:", err));
    }

  } catch (error) {
    console.error("❌ ERROR:", error);
    setSummary("Something went wrong. Check console.");
    setShowResults(true); // fallback UI
  } finally {
    setIsLoading(false); // 🔥 ALWAYS RESET
  }
};

  // 📊 Salary projection
  const salaryData = [
    { year: "2026", salary: 8 },
    { year: "2027", salary: 12 },
    { year: "2028", salary: 18 },
    { year: "2029", salary: 25 },
    { year: "2030", salary: 35 },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
            <Brain className="w-4 h-4 text-purple-400" />
            <span className="text-sm">AI Career Intelligence</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">
            Career Intelligence Engine
          </h1>

          <p className="text-gray-400">
            AI-powered career + university prediction
          </p>
        </div>

        {/* FORM */}
        {!showResults ? (
          <GlassCard className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-5">

              <input
                type="text"
                placeholder="Skills (Python, ML, etc)"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                className="w-full p-3 rounded-xl bg-gray-800"
                required
              />

              <input
                type="text"
                placeholder="Interests (AI, Web Dev)"
                value={formData.interests}
                onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                className="w-full p-3 rounded-xl bg-gray-800"
                required
              />

              <input
                type="number"
                placeholder="CGPA"
                value={formData.cgpa}
                onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                className="w-full p-3 rounded-xl bg-gray-800"
                required
              />

              <textarea
                placeholder="Career goals"
                value={formData.goals}
                onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                className="w-full p-3 rounded-xl bg-gray-800"
                required
              />

              <GradientButton type="submit" className="w-full">
                {isLoading ? "Analyzing..." : "Analyze My Career Path"}
              </GradientButton>

            </form>
          </GlassCard>
        ) : (

          <div className="space-y-8">

            {/* SUMMARY */}
            <GlassCard>
              <h3 className="mb-2">AI Insight</h3>
              <p>{summary}</p>

              {accuracy && (
                <p className="mt-3 text-purple-400">
                  Model Confidence: {accuracy}%
                </p>
              )}
            </GlassCard>

            {/* CAREERS */}
            <div className="grid md:grid-cols-3 gap-6">
              {careerPredictions.map((career, index) => (
                <GlassCard key={index}>
                  <div className="flex justify-between mb-3">
                    <Target />
                    <span className="text-xl">{career.match}%</span>
                  </div>

                  <h3>{career.title}</h3>

                  <p className="text-sm mt-2">
                    Salary: {career.salary}
                  </p>

                  <p className="text-sm">
                    Demand: {career.demand}
                  </p>
                </GlassCard>
              ))}
            </div>

            {/* 🎓 UNIVERSITIES (NEW SECTION) */}
            <GlassCard>
              <h3 className="mb-4">Recommended Universities</h3>

              <div className="grid md:grid-cols-2 gap-4">
                {universities.map((uni, index) => (
                  <div key={index} className="p-4 rounded-xl bg-gray-800 border border-gray-700">
                    <h4 className="font-semibold">{uni.university || "University"}</h4>
                    <p className="text-sm text-gray-400">{uni.country}</p>
                    <p className="text-sm mt-1">Fees: ₹{uni.fees || "N/A"}</p>
                    <p className="text-sm">ROI: {uni.roi || "N/A"}</p>

                    {/* 💰 Loan CTA */}
                    {uni.loan_required && (
                      <button className="mt-2 px-3 py-1 text-xs bg-green-600 rounded">
                        Loan Required 💰
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* GRAPH */}
            <GlassCard>
              <h3 className="mb-4 flex items-center gap-2">
                <TrendingUp /> Salary Projection
              </h3>

              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={salaryData}>
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="salary" stroke="#8884d8" />
                </LineChart>
              </ResponsiveContainer>
            </GlassCard>

            {/* RESET */}
            <div className="text-center">
              <GradientButton onClick={() => setShowResults(false)}>
                Analyze Again
              </GradientButton>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}