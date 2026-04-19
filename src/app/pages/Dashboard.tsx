import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import {
  TrendingUp,
  Briefcase,
  Target,
  Clock,
  Award,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { GradientButton } from "../components/GradientButton";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const statIcons = [TrendingUp, Briefcase, Award];

  // ✅ HARD CODED USER
  const [userName] = useState("Abhishek");

  // ✅ HARD CODED PROGRESS
  const [progressData] = useState([
    { month: "Jan", score: 60 },
    { month: "Feb", score: 68 },
    { month: "Mar", score: 75 },
    { month: "Apr", score: 82 },
  ]);

  // ✅ HARD CODED CAREER ANALYSIS
  const [recommendedCareers] = useState([
    {
      title: "AI/ML Engineer",
      match: 95,
      salary: "₹18-40 LPA",
      icon: Target,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Full Stack Developer",
      match: 88,
      salary: "₹12-25 LPA",
      icon: Target,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Data Scientist",
      match: 85,
      salary: "₹15-30 LPA",
      icon: Target,
      gradient: "from-green-500 to-emerald-500",
    },
  ]);

  // ✅ HARD CODED UNIVERSITIES (replacing internships)
  const [savedOpportunities] = useState([
    {
      university: "Stanford University",
      program: "MS Computer Science",
      type: "Postgraduate",
      deadline: "Apply in 2 months",
    },
    {
      university: "University of Toronto",
      program: "MSc Data Science",
      type: "Postgraduate",
      deadline: "Apply in 1 month",
    },
    {
      university: "IIT Bombay",
      program: "M.Tech AI",
      type: "Postgraduate",
      deadline: "GATE 2026",
    },
  ]);

  // ✅ HARD CODED STATS
  const [stats] = useState([
    { label: "Profile Strength", value: "82%", icon: TrendingUp },
    { label: "Applications", value: "8", icon: Briefcase },
    { label: "Saved Universities", value: "12", icon: Award },
  ]);

  // ✅ HARD CODED TASKS
  const [tasks] = useState([
    { task: "Prepare for GRE", completed: true },
    { task: "Build AI Project", completed: true },
    { task: "Shortlist Universities", completed: false },
    { task: "Apply for Scholarships", completed: false },
  ]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="mb-2">Welcome back, {userName}! 👋</h1>
          <p className="text-foreground/70 text-lg">
            Here's your personalized education dashboard
          </p>
        </motion.div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <GlassCard key={index}>
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                  <p className="text-3xl">{stat.value}</p>
                </div>
                <stat.icon className="w-8 h-8 text-purple-400" />
              </div>
            </GlassCard>
          ))}
        </div>

        {/* GRAPH */}
        <GlassCard className="mb-8">
          <h3 className="mb-4">Career Readiness Score</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={progressData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="score" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* CAREERS */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {recommendedCareers.map((career, index) => (
            <GlassCard key={index}>
              <h3>{career.title}</h3>
              <p>Match: {career.match}%</p>
              <p>Salary: {career.salary}</p>
            </GlassCard>
          ))}
        </div>

        {/* UNIVERSITIES */}
        <GlassCard className="mb-8">
          <h3 className="mb-4">Saved Universities</h3>

          <div className="space-y-4">
            {savedOpportunities.map((opp, index) => (
              <div
                key={index}
                className="flex justify-between p-4 rounded-xl bg-gray-800"
              >
                <div>
                  <h4>{opp.university}</h4>
                  <p className="text-sm text-gray-400">{opp.program}</p>
                </div>

                <div className="text-right">
                  <span className="text-xs bg-purple-500 px-2 py-1 rounded">
                    {opp.type}
                  </span>
                  <div className="flex items-center gap-1 mt-2 text-xs">
                    <Clock className="w-3 h-3" />
                    {opp.deadline}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* TASKS */}
        <GlassCard>
          <h3 className="mb-4">Your Progress</h3>

          {tasks.map((task, index) => (
            <div key={index} className="flex gap-3 mb-2">
              {task.completed ? (
                <CheckCircle className="text-green-400" />
              ) : (
                <Clock />
              )}
              <span>{task.task}</span>
            </div>
          ))}
        </GlassCard>
      </div>
    </div>
  );
}