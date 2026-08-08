import { useEffect, useState } from "react";
import { getStatistics } from "../services/statisticsService";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

import {
  BarChart3,
  FileText,
  UserCircle,
  Code2,
  CheckCircle2,
  PieChart,
  Loader2,
} from "lucide-react";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function Statistics() {

  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const data = await getStatistics();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!stats) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#020617] text-[#F8FAFC]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#2563EB] animate-spin" />
          <p className="text-sm text-[#94A3B8]">Loading statistics...</p>
        </div>
      </div>
    );
  }

  const chartData = {
    labels: [
      "Resume",
      "Profile"
    ],
    datasets: [
      {
        data: [
          stats.resume_score,
          stats.profile_completion,
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#020617] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              Statistics
            </h1>
            <p className="text-sm text-[#94A3B8] mt-0.5">
              Track your progress and performance at a glance.
            </p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

          <div className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-medium text-[#94A3B8] mb-2">
              Resume Score
            </h2>
            <p className="text-3xl font-bold text-[#F8FAFC]">
              {stats.resume_score}%
            </p>
          </div>

          <div className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
              <UserCircle className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-medium text-[#94A3B8] mb-2">
              Profile
            </h2>
            <p className="text-3xl font-bold text-[#F8FAFC]">
              {stats.profile_completion}%
            </p>
          </div>

          <div className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
              <Code2 className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-medium text-[#94A3B8] mb-2">
              Skills
            </h2>
            <p className="text-3xl font-bold text-[#F8FAFC]">
              {stats.skills_found}
            </p>
          </div>

          <div className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">
            <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h2 className="text-sm font-medium text-[#94A3B8] mb-2">
              Completed
            </h2>
            <p className="text-3xl font-bold text-[#F8FAFC]">
              {stats.completed_skills}
            </p>
          </div>

        </div>

        {/* Chart Container */}
        <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8">

          <div className="flex items-center gap-2 mb-8">
            <PieChart className="w-4 h-4 text-[#2563EB]" />
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              Performance Chart
            </h2>
          </div>

          <div className="flex justify-center sm:justify-start">
            <div className="w-64 sm:w-80">
              <Doughnut data={chartData} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Statistics;