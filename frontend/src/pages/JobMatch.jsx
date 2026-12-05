import { useState } from "react";
import { matchJob } from "../services/jobMatchService";
import {
  Briefcase,
  Loader2,
  Target,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";

function JobMatch() {
  const [jobDescription, setJobDescription] = useState("");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const handleMatch = async () => {
    if (!jobDescription.trim()) {
      alert("Please enter Job Description");
      return;
    }

    try {
      setLoading(true);

      const response = await matchJob(jobDescription);

      if (response && response.success) {
        setResult(response.data);
      } else {
        alert(response?.message || "Unable to Match Job. Please ensure you have uploaded your resume.");
      }

    } catch (error) {
      console.log(error);
      const msg = error.response?.data?.message || "Unable to Match Job";
      alert(msg);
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
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] tracking-tight">
              AI Job Match
            </h1>
            <p className="text-sm text-[#94A3B8] mt-0.5">
              Paste a job description to see how well your profile matches.
            </p>
          </div>
        </div>

        {/* Input Card */}
        <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8">

          <label className="block text-sm font-medium text-[#F8FAFC] mb-3">
            Paste Job Description
          </label>

          <textarea
            rows="10"
            className="w-full p-4 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors resize-none"
            placeholder="Paste job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />

          <button
            onClick={handleMatch}
            disabled={loading}
            className="mt-6 w-full sm:w-auto flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Matching...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Match Job
              </>
            )}
          </button>

        </div>

        {result && (

          <div className="mt-8 space-y-6">

            {/* Match Percentage */}
            <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8">

              <h2 className="text-lg font-semibold text-[#F8FAFC] mb-6 flex items-center gap-2">
                <Target className="w-4 h-4 text-[#2563EB]" />
                Job Match Result
              </h2>

              <div>

                <div className="flex items-center justify-between mb-3">

                  <span className="text-sm font-medium text-[#94A3B8]">
                    Match Percentage
                  </span>

                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/30 text-[#93C5FD] text-sm font-bold">
                    {result.match_percentage}%
                  </span>

                </div>

                <div className="w-full bg-[#1E293B] rounded-full h-3 overflow-hidden">

                  <div
                    className="bg-[#2563EB] h-3 rounded-full transition-all duration-500"
                    style={{
                      width: `${result.match_percentage}%`,
                    }}
                  ></div>

                </div>

              </div>

            </div>

            {/* Matched Skills */}
            <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8">

              <h2 className="text-lg font-semibold text-[#F8FAFC] mb-5 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Matching Skills
              </h2>

              <div className="flex flex-wrap gap-2.5">

                {result.matched_skills.length > 0 ? (

                  result.matched_skills.map((skill, index) => (

                    <span
                      key={index}
                      className="bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-full text-emerald-300 text-sm font-medium"
                    >
                      {skill}
                    </span>

                  ))

                ) : (

                  <p className="text-sm text-[#94A3B8]">
                    No Matching Skills
                  </p>

                )}

              </div>

            </div>

            {/* Missing Skills */}
            <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-6 sm:p-8">

              <h2 className="text-lg font-semibold text-[#F8FAFC] mb-5 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-400" />
                Missing Skills
              </h2>

              <div className="flex flex-wrap gap-2.5">

                {result.missing_skills.length > 0 ? (

                  result.missing_skills.map((skill, index) => (

                    <span
                      key={index}
                      className="bg-red-500/10 border border-red-500/30 px-4 py-1.5 rounded-full text-red-300 text-sm font-medium"
                    >
                      {skill}
                    </span>

                  ))

                ) : (

                  <p className="text-sm text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Excellent! No Missing Skills
                  </p>

                )}

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}

export default JobMatch;