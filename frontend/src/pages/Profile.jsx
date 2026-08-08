import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/profileService";
import {
  User,
  Mail,
  GraduationCap,
  BookOpen,
  CalendarDays,
  Target,
  FileText,
  Sparkles,
  Save,
} from "lucide-react";

function Profile() {
  const [profile, setProfile] = useState({
    full_name: "",
    email: "",
    college: "",
    branch: "",
    year: "",
    career_goal: "",
    bio: "",
    skills: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  // Load Profile
  const fetchProfile = async () => {
    try {
      const user = await getProfile();

      console.log("Profile Response:", user);

      setProfile({
        full_name: user.full_name || "",
        email: user.email || "",
        college: user.college || "",
        branch: user.branch || "",
        year: user.year || "",
        career_goal: user.career_goal || "",
        bio: user.bio || "",
        skills: Array.isArray(user.skills)
          ? user.skills.join(", ")
          : user.skills || "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to load profile");
    }
  };

  // Handle Input
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Update Profile
  const handleUpdate = async () => {
    try {
      await updateProfile({
        ...profile,
        skills: profile.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter((skill) => skill !== ""),
      });

      alert("✅ Profile Updated Successfully");
      fetchProfile();
    } catch (error) {
      console.error(error);
      alert("❌ Profile Update Failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] px-4 py-10 sm:px-6 lg:px-10">
      <div className="max-w-3xl mx-auto">

        {/* Header / Identity Card */}
        <div className="relative bg-[#111827]/70 backdrop-blur-md border border-[#334155] rounded-2xl shadow-2xl shadow-black/40 p-8 sm:p-10 mb-6 overflow-hidden">
          <div className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#2563EB]/10 blur-3xl" />

          <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#2563EB]/10 border border-[#2563EB]/30 flex items-center justify-center text-[#2563EB] text-2xl font-bold">
              {profile.full_name ? profile.full_name.charAt(0).toUpperCase() : <User className="w-7 h-7" />}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
                  {profile.full_name || "My Profile"}
                </h1>
                <Sparkles className="w-4 h-4 text-[#2563EB]" />
              </div>
              <p className="text-sm text-[#94A3B8] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                {profile.email}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Details Section */}
        <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-8 sm:p-10 mb-6">
          <h2 className="text-lg font-semibold text-[#F8FAFC] mb-6">
            Personal Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
                <User className="w-3.5 h-3.5 text-[#94A3B8]" />
                Full Name
              </label>
              <input
                type="text"
                name="full_name"
                value={profile.full_name}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
                <Mail className="w-3.5 h-3.5 text-[#94A3B8]" />
                Email
              </label>
              <input
                type="email"
                name="email"
                value={profile.email}
                disabled
                className="w-full px-4 py-2.5 rounded-lg bg-[#0B1220] text-[#94A3B8] border border-[#334155] cursor-not-allowed text-sm"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#94A3B8]" />
                College
              </label>
              <input
                type="text"
                name="college"
                value={profile.college}
                onChange={handleChange}
                placeholder="College"
                className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#94A3B8]" />
                Branch
              </label>
              <input
                type="text"
                name="branch"
                value={profile.branch}
                onChange={handleChange}
                placeholder="Branch"
                className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-[#94A3B8]" />
                Year
              </label>
              <input
                type="text"
                name="year"
                value={profile.year}
                onChange={handleChange}
                placeholder="Year"
                className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-sm font-medium text-[#F8FAFC] mb-1.5">
                <Target className="w-3.5 h-3.5 text-[#94A3B8]" />
                Career Goal
              </label>
              <input
                type="text"
                name="career_goal"
                value={profile.career_goal}
                onChange={handleChange}
                placeholder="Career Goal"
                className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
              />
            </div>

          </div>
        </div>

        {/* About Section */}
        <div className="bg-[#111827] border border-[#334155] rounded-2xl shadow-lg shadow-black/20 p-8 sm:p-10 mb-6">
          <h2 className="text-lg font-semibold text-[#F8FAFC] mb-6 flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#2563EB]" />
            About
          </h2>

          <div className="mb-5">
            <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
              Bio
            </label>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              rows="4"
              placeholder="Tell us about yourself"
              className="w-full px-4 py-3 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
              Skills
              <span className="text-[#94A3B8] font-normal ml-1.5">(comma separated)</span>
            </label>
            <textarea
              name="skills"
              value={profile.skills}
              onChange={handleChange}
              rows="3"
              placeholder="React, Python, SQL..."
              className="w-full px-4 py-3 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors resize-none"
            />
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleUpdate}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#3B82F6] text-white px-8 py-3 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
        >
          <Save className="w-4 h-4" />
          Update Profile
        </button>

      </div>
    </div>
  );
}

export default Profile;