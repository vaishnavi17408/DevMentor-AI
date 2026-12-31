import { useState, useEffect } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import {
  uploadResume,
  analyzeResume,
  generateAIFeedback,
} from "../services/resumeService";
import {
  FileText,
  UploadCloud,
  ScanSearch,
  Target,
  Code2,
  AlertTriangle,
  BookOpen,
  FolderGit2,
  Award,
  Mic,
  Route,
  Bot,
  CheckCircle2,
  XCircle,
  Sparkles,
  Loader2,
  ThumbsUp,
  AlertCircle,
  FileCheck,
  Briefcase,
  BarChart3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

function Resume() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [resumeName, setResumeName] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [loadingAI, setLoadingAI] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);

  useEffect(() => {
    const loadExisting = async () => {
      try {
        const response = await analyzeResume();
        if (response && response.success && response.analysis) {
          setResumeName(response.resume_name || "Uploaded Resume");
          setAnalysis(response.analysis);
        }
      } catch {
        // No previous resume uploaded or initial load, ignore silently
      }
    };
    loadExisting();
  }, []);

  const handleUpload = async () => {
    if (!file) {
      setStatusMsg({ type: "error", text: "Please select a PDF file first." });
      return;
    }

    try {
      setUploading(true);
      setStatusMsg(null);

      const uploadResponse = await uploadResume(file);
      if (!uploadResponse || !uploadResponse.success) {
        setStatusMsg({
          type: "error",
          text: uploadResponse?.message || "Resume upload failed.",
        });
        return;
      }

      setResumeName(uploadResponse.resume_name);

      const analysisResponse = await analyzeResume(jobDescription);
      if (analysisResponse && analysisResponse.success && analysisResponse.analysis) {
        setAnalysis(analysisResponse.analysis);
        setStatusMsg({
          type: uploadResponse.warning ? "warning" : "success",
          text:
            uploadResponse.warning ||
            "Resume uploaded and analyzed successfully.",
        });
      } else {
        setStatusMsg({
          type: "error",
          text: analysisResponse?.message || "Resume uploaded, but analysis failed.",
        });
      }
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Resume upload failed.";
      setStatusMsg({ type: "error", text: msg });
    } finally {
      setUploading(false);
    }
  };

  const handleAnalyze = async () => {
    try {
      setAnalyzing(true);
      setStatusMsg(null);

      const response = await analyzeResume(jobDescription);
      if (!response || !response.success || !response.analysis) {
        setStatusMsg({
          type: "error",
          text: response?.message || "Please upload your resume first.",
        });
        return;
      }

      setResumeName(response.resume_name || resumeName);
      setAnalysis(response.analysis);
      setStatusMsg({
        type: "success",
        text: jobDescription.trim()
          ? "ATS analysis and job compatibility updated."
          : "Resume ATS analysis completed.",
      });
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Resume analysis failed.";
      setStatusMsg({ type: "error", text: msg });
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerateAI = async () => {
    try {
      setLoadingAI(true);
      setStatusMsg(null);

      const response = await generateAIFeedback(jobDescription);
      if (!response || !response.success || !response.ai_feedback) {
        setStatusMsg({
          type: "error",
          text: response?.message || "Failed to generate AI feedback.",
        });
        return;
      }

      setAnalysis((prev) => ({
        ...prev,
        ai_feedback: response.ai_feedback,
      }));
      setStatusMsg({
        type: "success",
        text: response.message || "AI feedback generated successfully.",
      });
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Failed to generate AI feedback.";
      setStatusMsg({ type: "error", text: msg });
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-5xl mx-auto">

        <div className="bg-[#111827]/80 backdrop-blur-md border border-[#334155] rounded-2xl shadow-2xl shadow-black/40 p-8 sm:p-10">

          <div className="flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
              <FileText className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
              Resume Analyzer
            </h1>
          </div>

          {/* Upload Area */}
          <div className="border-2 border-dashed border-[#334155] hover:border-[#2563EB] rounded-xl p-8 text-center transition-colors duration-200 bg-[#020617]/50 mb-6">
            <label htmlFor="resume-upload" className="flex flex-col items-center gap-3 cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#F8FAFC]">
                  {file ? file.name : "Click to select your resume"}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">PDF files only</p>
              </div>
            </label>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </div>

          {/* Optional Target Job Description */}
          <div className="mb-6">
            <label
              htmlFor="target-job-description"
              className="block text-sm font-medium text-[#F8FAFC] mb-2"
            >
              Optional Job Description{" "}
              <span className="text-xs font-normal text-[#94A3B8]">
                (for separate Job Compatibility &amp; Keyword Matching)
              </span>
            </label>
            <textarea
              id="target-job-description"
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste a target job description here to compare required skills, preferred skills, and technical keywords against your resume..."
              className="w-full p-3.5 rounded-xl bg-[#020617]/70 text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors resize-y"
            />
          </div>

          {statusMsg && (
            <div
              role="alert"
              aria-live="polite"
              className={`mb-6 flex items-start gap-2.5 p-3.5 rounded-xl border text-sm ${
                statusMsg.type === "error"
                  ? "bg-red-500/10 border-red-500/30 text-red-200"
                  : statusMsg.type === "warning"
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-200"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-200"
              }`}
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{statusMsg.text}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading || analyzing}
              className="flex-1 flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20 cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Uploading &amp; Analyzing...
                </>
              ) : (
                <>
                  <UploadCloud className="w-4 h-4" />
                  Upload Resume
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={analyzing || uploading}
              className="flex-1 flex items-center justify-center gap-2 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] disabled:opacity-70 disabled:cursor-not-allowed text-[#F8FAFC] px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 cursor-pointer"
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#2563EB]" />
                  Analyzing...
                </>
              ) : (
                <>
                  <ScanSearch className="w-4 h-4 text-[#2563EB]" />
                  {jobDescription.trim() ? "Analyze Resume & Match JD" : "Analyze Resume"}
                </>
              )}
            </button>
          </div>

          {resumeName && (
            <div className="mb-8 bg-[#0B1220] border border-[#334155] rounded-xl p-5 flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#2563EB] shrink-0" />
              <div>
                <h2 className="text-sm font-semibold text-[#F8FAFC]">
                  Uploaded Resume
                </h2>
                <p className="text-sm text-[#94A3B8] mt-0.5">{resumeName}</p>
              </div>
            </div>
          )}

          {analysis && (
            <div className="mt-8 bg-[#0B1220] border border-[#334155] rounded-2xl p-6 sm:p-8">

              <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2">
                    <ScanSearch className="w-5 h-5 text-[#2563EB]" />
                    ATS Compatibility Analysis
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Calculated using deterministic, rule-based checks across 7 weighted categories (100 points total). Independent of AI feedback.
                  </p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/30 text-[#93C5FD] text-xs font-medium self-start sm:self-center">
                  Rule-Based Score
                </span>
              </div>

              {/* Score Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">

                <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 text-center shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
                  <h3 className="text-[#94A3B8] text-sm font-medium mb-4">Resume Score</h3>

                  <div className="w-28 h-28 mx-auto">
                    <CircularProgressbar
                      value={analysis.resume_score}
                      text={`${analysis.resume_score}/100`}
                      styles={buildStyles({
                        pathColor: "#2563EB",
                        trailColor: "#1E293B",
                        textColor: "#F8FAFC",
                      })}
                    />
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-3">
                    Overall score synced with Dashboard &amp; Statistics
                  </p>
                </div>

                <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 text-center shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
                  <h3 className="text-[#94A3B8] text-sm font-medium mb-4">ATS Score</h3>

                  <div className="w-28 h-28 mx-auto">
                    <CircularProgressbar
                      value={analysis.ats_score}
                      text={`${analysis.ats_score}/100`}
                      styles={buildStyles({
                        pathColor: "#3B82F6",
                        trailColor: "#1E293B",
                        textColor: "#F8FAFC",
                      })}
                    />
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-3">
                    7-category deterministic ATS compatibility estimate
                  </p>
                </div>

                <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 text-center shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
                  <h3 className="text-[#94A3B8] text-sm font-medium mb-4">Job Readiness</h3>

                  <div className="w-28 h-28 mx-auto">
                    <CircularProgressbar
                      value={analysis.job_readiness}
                      text={`${analysis.job_readiness}%`}
                      styles={buildStyles({
                        pathColor: "#60A5FA",
                        trailColor: "#1E293B",
                        textColor: "#F8FAFC",
                      })}
                    />
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-3">
                    55% ATS Score + 45% Top Career Role Skill Match
                  </p>
                </div>

              </div>

              {/* Previous Upload Comparison */}
              {analysis.previous_comparison && (
                <div className="mb-8 bg-[#111827] border border-[#334155] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#F8FAFC]">
                        Comparison vs. Previous Upload
                      </h3>
                      <p className="text-xs text-[#94A3B8] mt-0.5">
                        Previous: {analysis.previous_comparison.previous_resume_name} ({analysis.previous_comparison.previous_score}/100)
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border self-start sm:self-center ${
                      analysis.previous_comparison.score_delta > 0
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                        : analysis.previous_comparison.score_delta < 0
                        ? "bg-red-500/10 border-red-500/30 text-red-300"
                        : "bg-slate-700/40 border-slate-600 text-slate-300"
                    }`}
                  >
                    {analysis.previous_comparison.score_delta > 0
                      ? `+${analysis.previous_comparison.score_delta} pts`
                      : `${analysis.previous_comparison.score_delta} pts`}
                  </span>
                </div>
              )}

              {/* 7-Category ATS Score Breakdown */}
              {Array.isArray(analysis.category_breakdown) && analysis.category_breakdown.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#2563EB]" />
                    ATS Score Breakdown (100 Points)
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {analysis.category_breakdown.map((cat) => (
                      <div
                        key={cat.key}
                        className="bg-[#111827] border border-[#334155] rounded-xl p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-[#F8FAFC]">
                            {cat.label}
                          </span>
                          <span className="text-sm font-bold text-[#93C5FD]">
                            {cat.score} / {cat.max_score}
                          </span>
                        </div>
                        <div className="w-full bg-[#1E293B] rounded-full h-2 mb-2.5 overflow-hidden">
                          <div
                            className="bg-[#2563EB] h-2 rounded-full transition-all duration-500"
                            style={{ width: `${cat.percentage}%` }}
                          />
                        </div>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">
                          {cat.evidence}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ATS Readability & Formatting Diagnostics */}
              {analysis.ats_readability && (
                <div className="mb-8 bg-[#111827] border border-[#334155] rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                    ATS Readability &amp; Structure Check
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3">
                      <p className="text-xs text-[#94A3B8]">Extractable Text</p>
                      <p className={`text-sm font-semibold mt-1 ${analysis.ats_readability.extractable_text ? "text-emerald-300" : "text-red-300"}`}>
                        {analysis.ats_readability.extractable_text ? "Readable" : "Insufficient"}
                      </p>
                    </div>
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3">
                      <p className="text-xs text-[#94A3B8]">Word Count</p>
                      <p className="text-sm font-semibold text-[#F8FAFC] mt-1">
                        {analysis.ats_readability.word_count}
                      </p>
                    </div>
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3">
                      <p className="text-xs text-[#94A3B8]">Pages</p>
                      <p className="text-sm font-semibold text-[#F8FAFC] mt-1">
                        {analysis.ats_readability.page_count ?? "N/A"}
                      </p>
                    </div>
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3">
                      <p className="text-xs text-[#94A3B8]">Dates Found</p>
                      <p className={`text-sm font-semibold mt-1 ${analysis.ats_readability.has_dates ? "text-emerald-300" : "text-amber-300"}`}>
                        {analysis.ats_readability.has_dates ? "Yes" : "Missing"}
                      </p>
                    </div>
                  </div>

                  {Array.isArray(analysis.ats_readability.headings_found) && (
                    <p className="text-xs text-[#94A3B8] mb-2">
                      <span className="text-[#F8FAFC] font-medium">Detected Headings:</span>{" "}
                      {analysis.ats_readability.headings_found.length > 0
                        ? analysis.ats_readability.headings_found.join(", ")
                        : "None detected"}
                    </p>
                  )}

                  {Array.isArray(analysis.ats_readability.layout_warnings) &&
                    analysis.ats_readability.layout_warnings.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {analysis.ats_readability.layout_warnings.map((warn, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs text-amber-200 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3"
                          >
                            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                            <span>{warn}</span>
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              )}

              {/* Separate Job-Specific Compatibility Panel */}
              {analysis.job_compatibility && (
                <div className="mb-8 bg-[#111827] border border-[#2563EB]/40 rounded-xl p-6 shadow-lg shadow-[#2563EB]/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#2563EB]" />
                        Job-Specific Compatibility
                      </h3>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        Scored separately from your general ATS score (required/preferred JD skills, distinct keywords, experience, projects &amp; education).
                      </p>
                    </div>
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#2563EB]/15 border border-[#2563EB]/40 text-[#93C5FD] text-base font-bold self-start sm:self-center">
                      {analysis.job_compatibility.compatibility_score}% Match
                    </span>
                  </div>

                  <div className="w-full bg-[#1E293B] rounded-full h-2.5 mb-5 overflow-hidden">
                    <div
                      className="bg-[#2563EB] h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${analysis.job_compatibility.compatibility_score}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3.5">
                      <p className="text-xs text-[#94A3B8]">Experience Alignment</p>
                      <p className={`text-sm font-semibold mt-1 ${analysis.job_compatibility.experience_requirement?.met ? "text-emerald-300" : "text-amber-300"}`}>
                        {analysis.job_compatibility.experience_requirement?.jd_requirement}
                      </p>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        {analysis.job_compatibility.experience_requirement?.detail}
                      </p>
                    </div>
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3.5">
                      <p className="text-xs text-[#94A3B8]">Education Requirement</p>
                      <p className={`text-sm font-semibold mt-1 ${analysis.job_compatibility.education_requirement?.met ? "text-emerald-300" : "text-amber-300"}`}>
                        {analysis.job_compatibility.education_requirement?.jd_requirement}
                      </p>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        {analysis.job_compatibility.education_requirement?.detail}
                      </p>
                    </div>
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-3.5">
                      <p className="text-xs text-[#94A3B8]">Project Relevance</p>
                      <p className="text-sm font-semibold text-[#93C5FD] mt-1">
                        {analysis.job_compatibility.project_relevance?.score ?? 0}% Term Overlap
                      </p>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        {analysis.job_compatibility.project_relevance?.detail}
                      </p>
                    </div>
                  </div>

                  {/* Required vs Preferred JD Skills Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-4">
                      <p className="text-xs font-semibold text-[#F8FAFC] mb-2">
                        Required JD Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {analysis.job_compatibility.required_skills?.matched?.map((sk, idx) => (
                          <span
                            key={`req-m-${idx}`}
                            className="bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full text-emerald-300 text-xs font-medium"
                          >
                            ✓ {sk}
                          </span>
                        ))}
                        {analysis.job_compatibility.required_skills?.missing?.map((sk, idx) => (
                          <span
                            key={`req-x-${idx}`}
                            className="bg-red-500/10 border border-red-500/30 px-2.5 py-1 rounded-full text-red-300 text-xs font-medium"
                          >
                            ✕ {sk}
                          </span>
                        ))}
                        {!analysis.job_compatibility.required_skills?.matched?.length &&
                          !analysis.job_compatibility.required_skills?.missing?.length && (
                            <span className="text-xs text-[#94A3B8]">
                              No specific catalog skills detected in Required section.
                            </span>
                          )}
                      </div>
                    </div>

                    <div className="bg-[#0B1220] border border-[#334155] rounded-lg p-4">
                      <p className="text-xs font-semibold text-[#F8FAFC] mb-2">
                        Preferred / Nice-to-Have Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {analysis.job_compatibility.preferred_skills?.matched?.map((sk, idx) => (
                          <span
                            key={`pref-m-${idx}`}
                            className="bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full text-emerald-300 text-xs font-medium"
                          >
                            ✓ {sk}
                          </span>
                        ))}
                        {analysis.job_compatibility.preferred_skills?.missing?.map((sk, idx) => (
                          <span
                            key={`pref-x-${idx}`}
                            className="bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full text-amber-200 text-xs font-medium"
                          >
                            ○ {sk}
                          </span>
                        ))}
                        {!analysis.job_compatibility.preferred_skills?.matched?.length &&
                          !analysis.job_compatibility.preferred_skills?.missing?.length && (
                            <span className="text-xs text-[#94A3B8]">
                              No separate preferred skills listed (weights shifted to required skills &amp; keywords).
                            </span>
                          )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-emerald-400 mb-2">
                        Matched JD Keywords &amp; Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {analysis.job_compatibility.matched_keywords?.length > 0 ? (
                          analysis.job_compatibility.matched_keywords.map((kw, idx) => (
                            <span
                              key={idx}
                              className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-emerald-300 text-xs font-medium"
                            >
                              {kw}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-[#94A3B8]">None matched yet.</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-red-400 mb-2">
                        Missing JD Keywords &amp; Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {analysis.job_compatibility.missing_keywords?.length > 0 ? (
                          analysis.job_compatibility.missing_keywords.map((kw, idx) => (
                            <span
                              key={idx}
                              className="bg-red-500/10 border border-red-500/30 px-3 py-1 rounded-full text-red-300 text-xs font-medium"
                            >
                              {kw}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-emerald-300">All detected JD keywords matched!</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {Array.isArray(analysis.job_compatibility.recommendations) &&
                    analysis.job_compatibility.recommendations.length > 0 && (
                      <div className="border-t border-[#334155] pt-4">
                        <p className="text-xs font-semibold text-[#F8FAFC] mb-2">
                          Tailoring Recommendations
                        </p>
                        <ul className="space-y-1.5">
                          {analysis.job_compatibility.recommendations.map((rec, idx) => (
                            <li key={idx} className="text-xs text-[#94A3B8] flex items-start gap-2">
                              <span className="text-[#2563EB] mt-0.5">•</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              )}

              {/* Detected Role */}
              <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 mb-8 shadow-lg shadow-black/20">
                <h2 className="text-sm font-medium text-[#94A3B8] mb-2 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-[#2563EB]" />
                  Detected Role
                </h2>
                <p className="text-2xl font-bold text-[#F8FAFC]">
                  {analysis.detected_role}
                </p>
              </div>

              {/* Career Match */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#2563EB]" />
                  Career Match
                </h3>

                <div className="space-y-3">
                  {analysis.career_matches?.map((career, index) => (
                    <div key={index} className="bg-[#111827] border border-[#334155] rounded-lg p-4">

                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-[#F8FAFC] text-sm">{career.role}</span>
                        <span className="text-[#2563EB] font-semibold text-sm">
                          {career.match_percentage}%
                        </span>
                      </div>

                      <div className="w-full bg-[#1E293B] rounded-full h-2">
                        <div
                          className="bg-[#2563EB] h-2 rounded-full transition-all duration-500"
                          style={{ width: `${career.match_percentage}%` }}
                        ></div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* <pre className="bg-[#020617] border border-[#334155] rounded-lg p-4 text-xs text-[#94A3B8] overflow-x-auto mb-8">
{JSON.stringify(analysis.ai_feedback, null, 2)}
              </pre> */}

              {/* Resume Sections */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                  Resume Sections
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(analysis?.resume_sections || {}).map(([key, value]) => (
                    <div
                      key={key}
                      className={`flex items-center gap-2.5 p-3.5 rounded-lg border text-sm font-medium ${
                        value
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                          : "bg-red-500/10 border-red-500/30 text-red-300"
                      }`}
                    >
                      {value ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0" />
                      )}
                      {key.replaceAll("_", " ")}
                    </div>
                  ))}
                </div>
              </div>

              {/* All Detected Technical Skills (Full Catalog) */}
              {Array.isArray(analysis.technical_skills) && (
                <div className="mb-8">
                  <div className="mb-3">
                    <h3 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-[#2563EB]" />
                      All Detected Technical Skills ({analysis.technical_skills.length})
                    </h3>
                    <p className="text-xs text-[#94A3B8] mt-1">
                      Recognized across the full technical skills catalog (used for the Technical Skills category).
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {analysis.technical_skills.length > 0 ? (
                      analysis.technical_skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-[#111827] border border-[#334155] px-3.5 py-1.5 rounded-full text-[#F8FAFC] text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-[#94A3B8]">No recognized technical skills detected.</span>
                    )}
                  </div>
                </div>
              )}

              {/* Role-Specific Skills Found */}
              <div className="mb-8">
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-[#F8FAFC] flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#2563EB]" />
                    Role-Specific Skills Found{analysis.detected_role ? ` (${analysis.detected_role})` : ""} ({analysis.skills_found?.length || 0})
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Subset of your skills matching the core, secondary, and bonus requirements for your detected role.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {analysis.skills_found?.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-[#2563EB]/10 border border-[#2563EB]/30 px-4 py-1.5 rounded-full text-[#93C5FD] text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Role Skills */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  Missing Role Skills{analysis.detected_role ? ` (${analysis.detected_role})` : ""}
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {analysis.missing_skills?.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-red-500/10 border border-red-500/30 px-4 py-1.5 rounded-full text-red-300 text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Matched & Missing Domain Keywords */}
              {(Array.isArray(analysis.matched_keywords) || Array.isArray(analysis.missing_keywords)) && (
                <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-[#111827] border border-[#334155] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Matched Domain Keywords
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.matched_keywords?.length > 0 ? (
                        analysis.matched_keywords.map((kw, index) => (
                          <span
                            key={index}
                            className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-emerald-300 text-xs font-medium"
                          >
                            {kw}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-[#94A3B8]">No domain keywords matched.</span>
                      )}
                    </div>
                  </div>

                  <div className="bg-[#111827] border border-[#334155] rounded-xl p-5">
                    <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-400" />
                      Missing Domain Keywords
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.missing_keywords?.length > 0 ? (
                        analysis.missing_keywords.map((kw, index) => (
                          <span
                            key={index}
                            className="bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-amber-200 text-xs font-medium"
                          >
                            {kw}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-emerald-300">All target domain keywords matched!</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Actionable Improvement Suggestions */}
              {Array.isArray(analysis.suggestions) && analysis.suggestions.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400" />
                    Actionable ATS Suggestions
                  </h3>
                  <ul className="space-y-2.5">
                    {analysis.suggestions.map((item, idx) => (
                      <li
                        key={idx}
                        className="bg-[#111827] border border-[#334155] p-3.5 rounded-lg text-sm text-[#F8FAFC] flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommended Courses */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#2563EB]" />
                  Recommended Courses
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {analysis.recommended_courses?.map((course, index) => (
                    <div
                      key={index}
                      className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] p-3.5 rounded-lg text-sm text-[#F8FAFC] transition-colors duration-200"
                    >
                      {course}
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Projects */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-[#2563EB]" />
                  Recommended Projects
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {analysis.recommended_projects?.map((project, index) => (
                    <div
                      key={index}
                      className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] p-3.5 rounded-lg text-sm text-[#F8FAFC] transition-colors duration-200"
                    >
                      {project}
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#2563EB]" />
                  Recommended Certifications
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {analysis.recommended_certifications?.map((cert, index) => (
                    <div
                      key={index}
                      className="bg-[#111827] border border-[#334155] hover:border-[#2563EB] p-3.5 rounded-lg text-sm text-[#F8FAFC] transition-colors duration-200"
                    >
                      {cert}
                    </div>
                  ))}
                </div>
              </div>

              {/* Interview Topics */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-[#2563EB]" />
                  Interview Topics
                </h3>

                <div className="flex flex-wrap gap-2.5">
                  {analysis.interview_topics?.map((topic, index) => (
                    <span
                      key={index}
                      className="bg-[#2563EB]/10 border border-[#2563EB]/30 px-4 py-1.5 rounded-full text-[#93C5FD] text-sm font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learning Roadmap */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <Route className="w-4 h-4 text-[#2563EB]" />
                  Learning Roadmap
                </h3>

                <ol className="space-y-2.5">
                  {analysis.roadmap?.map((step, index) => (
                    <li
                      key={index}
                      className="bg-[#111827] border border-[#334155] p-3.5 rounded-lg text-sm text-[#F8FAFC] flex gap-2.5"
                    >
                      <span className="text-[#2563EB] font-semibold shrink-0">{index + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {analysis.ai_feedback ? (

                <div className="mt-10 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2">
                        <Bot className="w-5 h-5 text-[#2563EB]" />
                        AI Qualitative Feedback (Gemini — Advisory Only)
                      </h2>
                      <p className="text-xs text-[#94A3B8] mt-1">
                        Qualitative writing &amp; interview advice generated by Gemini. Does not change deterministic ATS scores.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleGenerateAI}
                      disabled={loadingAI}
                      className="inline-flex items-center justify-center gap-2 bg-[#111827] border border-[#334155] hover:border-[#2563EB] disabled:opacity-70 disabled:cursor-not-allowed text-[#F8FAFC] px-4 py-2 rounded-lg font-semibold text-xs transition-colors duration-200 self-start sm:self-center cursor-pointer"
                    >
                      {loadingAI ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2563EB]" />
                          Updating AI Advice...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                          {jobDescription.trim() ? "Generate Job-Specific AI Advice" : "Refresh AI Feedback"}
                        </>
                      )}
                    </button>
                  </div>

                  {/* Summary */}
                  {analysis.ai_feedback.summary && (
                    <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20">
                      <h3 className="text-sm font-semibold text-[#F8FAFC] mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#2563EB]" />
                        Resume Summary
                      </h3>
                      <p className="text-[#94A3B8] text-sm leading-relaxed">
                        {analysis.ai_feedback.summary}
                      </p>
                    </div>
                  )}

                  {/* Strengths */}
                  {Array.isArray(analysis.ai_feedback.strengths) && analysis.ai_feedback.strengths.length > 0 && (
                    <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20">
                      <h3 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
                        <ThumbsUp className="w-4 h-4 text-emerald-400" />
                        Key Strengths
                      </h3>
                      <ul className="space-y-2">
                        {analysis.ai_feedback.strengths.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Weaknesses */}
                  {Array.isArray(analysis.ai_feedback.weaknesses) && analysis.ai_feedback.weaknesses.length > 0 && (
                    <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20">
                      <h3 className="text-sm font-semibold text-amber-400 mb-3 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-400" />
                        Areas for Improvement
                      </h3>
                      <ul className="space-y-2">
                        {analysis.ai_feedback.weaknesses.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* ATS Suggestions */}
                  {Array.isArray(analysis.ai_feedback.ats_suggestions) && analysis.ai_feedback.ats_suggestions.length > 0 && (
                    <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20">
                      <h3 className="text-sm font-semibold text-[#93C5FD] mb-3 flex items-center gap-2">
                        <FileCheck className="w-4 h-4 text-[#2563EB]" />
                        ATS Optimization Suggestions
                      </h3>
                      <ul className="space-y-2">
                        {analysis.ai_feedback.ats_suggestions.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Interview Tips */}
                  {Array.isArray(analysis.ai_feedback.interview_tips) && analysis.ai_feedback.interview_tips.length > 0 && (
                    <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20">
                      <h3 className="text-sm font-semibold text-purple-400 mb-3 flex items-center gap-2">
                        <Mic className="w-4 h-4 text-purple-400" />
                        Interview Tips
                      </h3>
                      <ul className="space-y-2">
                        {analysis.ai_feedback.interview_tips.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Job Fit Advice */}
                  {Array.isArray(analysis.ai_feedback.job_fit_advice) && analysis.ai_feedback.job_fit_advice.length > 0 && (
                    <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20">
                      <h3 className="text-sm font-semibold text-[#93C5FD] mb-3 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#2563EB]" />
                        Job-Specific AI Advice
                      </h3>
                      <ul className="space-y-2">
                        {analysis.ai_feedback.job_fit_advice.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </div>

              ) : (

                <div className="mt-10 bg-[#111827] border border-[#334155] rounded-xl p-8 text-center shadow-lg shadow-black/20">
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mx-auto mb-4">
                    <Bot className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-[#F8FAFC] mb-2">
                    AI Qualitative Feedback (Gemini — Advisory Only)
                  </h2>
                  <p className="text-xs text-[#94A3B8] mb-5">
                    Optional qualitative writing and interview guidance. Your deterministic ATS score does not depend on Gemini.
                  </p>

                  <button
                    onClick={handleGenerateAI}
                    disabled={loadingAI}
                    className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
                  >
                    {loadingAI ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Generating AI Feedback...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate AI Feedback
                      </>
                    )}
                  </button>
                </div>

              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Resume;