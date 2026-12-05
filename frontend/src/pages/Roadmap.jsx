import { useState } from "react";
import { generateRoadmap } from "../services/roadmapService";
import {
  Route,
  Target,
  Clock,
  Loader2,
  Sparkles,
  BookOpen,
  MapPin,
} from "lucide-react";

function Roadmap() {
  const [role, setRole] = useState("Python Developer");
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    try {
      setLoading(true);

      const data = await generateRoadmap(role);

      if (data && data.success) {
        setRoadmap(data);
      } else {
        alert(data?.message || "Please upload your resume first to generate a personalized roadmap.");
      }

    } catch (err) {
      console.log(err);
      alert("Unable to generate roadmap");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-4xl mx-auto">

        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] shrink-0">
            <Route className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              Career Roadmap
            </h1>
            <p className="text-sm text-[#94A3B8] mt-0.5">
              Generate a personalized, week-by-week learning path for your target role.
            </p>
          </div>
        </div>

        {/* Controls Card */}
        <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8 mb-10">
          <div className="flex flex-col sm:flex-row gap-4">

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-[#020617] text-[#F8FAFC] border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors appearance-none cursor-pointer"
            >
              <option>Python Developer</option>
              <option>Frontend Developer</option>
              <option>Backend Developer</option>
              <option>Full Stack Developer</option>
              <option>AI Engineer</option>
              <option>Data Scientist</option>
              <option>Java Developer</option>
            </select>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20 whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Roadmap
                </>
              )}
            </button>

          </div>
        </div>

        {/* Empty State */}
        {!roadmap && !loading && (
          <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-10 sm:p-14 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mx-auto mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-semibold text-[#F8FAFC] mb-1.5">
              No roadmap generated yet
            </h2>
            <p className="text-sm text-[#94A3B8] max-w-sm mx-auto">
              Select a target role above and generate your personalized learning roadmap.
            </p>
          </div>
        )}

        {roadmap && roadmap.success && (

          <>
            {/* Summary Cards */}
            <div className="grid sm:grid-cols-2 gap-5 mb-10">

              <div className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">
                <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
                  <Target className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-medium text-[#94A3B8] mb-2">
                  Match Percentage
                </h2>
                <p className="text-3xl font-bold text-[#F8FAFC]">
                  {roadmap.match_percentage}%
                </p>
              </div>

              <div className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">
                <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-medium text-[#94A3B8] mb-2">
                  Estimated Duration
                </h2>
                <p className="text-3xl font-bold text-[#F8FAFC]">
                  {roadmap.estimated_duration}
                </p>
              </div>

            </div>

            {/* Timeline */}
            <div className="relative">

              {/* Connecting line */}
              <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[#334155] hidden sm:block" />

              <div className="space-y-6">

                {roadmap.roadmap.map((week) => (

                  <div
                    key={week.week}
                    className="relative flex gap-5"
                  >

                    {/* Number Badge */}
                    <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#2563EB]/10 border-2 border-[#2563EB] text-[#2563EB] font-bold text-sm shrink-0 z-10 bg-[#020617]">
                      {week.week}
                    </div>

                    {/* Step Card */}
                    <div className="flex-1 bg-[#111827] border border-[#334155] hover:border-[#2563EB] rounded-2xl p-6 shadow-lg shadow-black/20 transition-colors duration-200">

                      <div className="flex items-center gap-2 mb-1 sm:hidden">
                        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#2563EB]/10 border border-[#2563EB] text-[#2563EB] font-bold text-xs shrink-0">
                          {week.week}
                        </span>
                        <h2 className="text-sm font-semibold text-[#2563EB] uppercase tracking-wide">
                          Week {week.week}
                        </h2>
                      </div>

                      <h2 className="hidden sm:block text-sm font-semibold text-[#2563EB] uppercase tracking-wide mb-1">
                        Week {week.week}
                      </h2>

                      <h3 className="text-xl font-bold text-[#F8FAFC] mb-4">
                        {week.skill}
                      </h3>

                      <div className="flex items-center gap-1.5 mb-3">
                        <BookOpen className="w-3.5 h-3.5 text-[#94A3B8]" />
                        <span className="text-xs font-medium text-[#94A3B8] uppercase tracking-wide">
                          Topics
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {week.topics.map((topic, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2.5 text-sm text-[#F8FAFC]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                            {topic}
                          </li>
                        ))}
                      </ul>

                    </div>

                  </div>

                ))}

              </div>

            </div>
          </>

        )}

      </div>
    </div>
  );
}

export default Roadmap;