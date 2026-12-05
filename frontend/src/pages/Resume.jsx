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
} from "lucide-react";

function Resume() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [resumeName, setResumeName] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    const loadExisting = async () => {
      try {
        const response = await analyzeResume();
        if (response && response.success && response.analysis) {
          setResumeName(response.resume_name || "Uploaded Resume");
          setAnalysis(response.analysis);
        }
      } catch (err) {
        // No previous resume uploaded or initial load, ignore silently
      }
    };
    loadExisting();
  }, []);
  const handleUpload = async () => {
  if (!file) {
    alert("Please select a PDF file.");
    return;
  }

  try {
    // Upload Resume
    const uploadResponse = await uploadResume(file);

    setResumeName(uploadResponse.resume_name);

    // Automatically Analyze Resume
    const analysisResponse = await analyzeResume();

    setAnalysis(analysisResponse.analysis);

    alert("Resume uploaded and analyzed successfully ✅");

  } catch (error) {
    console.log(error);
    alert("Resume upload failed ❌");
  }
};
  const handleAnalyze = async () => {
    try {
      const response = await analyzeResume();

      console.log(response);

      setAnalysis(response.analysis);

      alert("Resume analyzed successfully ✅");
    } catch (error) {
      console.log(error);
      alert("Resume analysis failed ❌");
    }
  };
  const handleGenerateAI = async () => {
  try {
    setLoadingAI(true);

    const response = await generateAIFeedback();

    setAnalysis((prev) => ({
      ...prev,
      ai_feedback: response.ai_feedback,
    }));

    alert("AI Feedback Generated Successfully ✅");
  } catch (error) {
    console.log(error);
    alert("Failed to generate AI Feedback");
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

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button
              onClick={handleUpload}
              className="flex-1 flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] text-white px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
            >
              <UploadCloud className="w-4 h-4" />
              Upload Resume
            </button>

            <button
              onClick={handleAnalyze}
              className="flex-1 flex items-center justify-center gap-2 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] text-[#F8FAFC] px-6 py-3 rounded-lg font-semibold text-sm transition-colors duration-200"
            >
              <ScanSearch className="w-4 h-4 text-[#2563EB]" />
              Analyze Resume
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

              <h2 className="text-xl font-bold text-[#F8FAFC] mb-8 flex items-center gap-2">
                <ScanSearch className="w-5 h-5 text-[#2563EB]" />
                AI Resume Analysis
              </h2>

              {/* Score Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">

                <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 text-center shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
                  <h3 className="text-[#94A3B8] text-sm font-medium mb-4">Resume Score</h3>

                  <div className="w-28 h-28 mx-auto">
                    <CircularProgressbar
                      value={analysis.resume_score}
                      text={`${analysis.resume_score}%`}
                      styles={buildStyles({
                        pathColor: "#2563EB",
                        trailColor: "#1E293B",
                        textColor: "#F8FAFC",
                      })}
                    />
                  </div>
                </div>

                <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 text-center shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
                  <h3 className="text-[#94A3B8] text-sm font-medium mb-4">ATS Score</h3>

                  <div className="w-28 h-28 mx-auto">
                    <CircularProgressbar
                      value={analysis.ats_score}
                      text={`${analysis.ats_score}%`}
                      styles={buildStyles({
                        pathColor: "#3B82F6",
                        trailColor: "#1E293B",
                        textColor: "#F8FAFC",
                      })}
                    />
                  </div>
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
                </div>

              </div>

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
                  {Object.entries(analysis?.resume_sections).map(([key, value]) => (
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

              {/* Skills Found */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#2563EB]" />
                  Skills Found
                </h3>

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

              {/* Missing Skills */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  Missing Skills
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
                  <h2 className="text-xl font-bold text-[#F8FAFC] flex items-center gap-2">
                    <Bot className="w-5 h-5 text-[#2563EB]" />
                    AI Resume Feedback
                  </h2>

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

                </div>

              ) : (

                <div className="mt-10 bg-[#111827] border border-[#334155] rounded-xl p-8 text-center shadow-lg shadow-black/20">
                  <div className="w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB] mx-auto mb-4">
                    <Bot className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-semibold text-[#F8FAFC] mb-5">
                    AI Resume Feedback
                  </h2>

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