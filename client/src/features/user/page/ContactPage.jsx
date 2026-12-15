import React, { useState } from "react";
import { API_BASE_URL } from "../../../config/api";
import Navbar from "../componenets/Navbar";
import PageBreadcrumbBanner from "../componenets/PageBreadcrumbBanner";
import OfficeMapLocationSection from "../componenets/OfficeMapLocationSection";
import Footer from "../componenets/Footer";
import contactHeroImg from "../../../assets/contact-hero.jpg";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Sparkles,
  Building2,
  ShieldCheck,
  ShieldAlert,
  AlertOctagon,
  ArrowRight,
  Globe,
} from "lucide-react";

export default function ContactPage({ currentUser, onNavigate, onLogout }) {
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    phone: "",
    projectType: "Online Data Entry Projects",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handlePortalRedirect = () => {
    if (!currentUser) {
      if (onNavigate) onNavigate("/login");
      return;
    }
    if (currentUser?.role === "admin") {
      if (onNavigate) onNavigate("/admin");
    } else if (currentUser?.accessLevel === "Medical") {
      if (onNavigate) onNavigate("/operator/medical");
    } else {
      if (onNavigate) onNavigate("/operator/telecom");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact-leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to submit your inquiry. Please try again.");
      }

      setSubmitted(true);
    } catch (error) {
      setSubmitError(error.message || "Unable to submit your inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-clip">
      <Navbar
        currentUser={currentUser}
        onNavigate={onNavigate}
        onLogout={onLogout}
        handlePortalRedirect={handlePortalRedirect}
      />

      <main className="flex-1">
        <PageBreadcrumbBanner
          title="Contact Us"
          subtitle="Connect With Our Operational Hub in Meerut, Uttar Pradesh & Request Custom Solutions"
          currentPage="Contact Us"
        />
        {/* Contact Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-slate-50/40 pt-12 sm:pt-20 pb-16 sm:pb-20 border-b border-slate-100 text-left">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10">
            <div className="absolute -top-10 left-10 w-80 h-80 bg-emerald-200/40 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute top-16 right-10 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl animate-float-slow" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Heading, Scope & Contact Highlights (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0e6b38] text-xs sm:text-sm font-semibold shadow-2xs">
                  <Sparkles className="w-4 h-4 text-[#0e6b38]" />
                  <span>Get in Touch With Abdiva Infotech</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
                  Connect With Our{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e6b38] to-emerald-600">
                    Data Operations Team
                  </span>
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed font-normal">
                  Whether you need to outsource high-volume enterprise document processing, establish a dedicated BPO team,
                  or discuss customized data solutions, our solutions architects are ready to assist you.
                </p>

                {/* Quick Consultation Checklist Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>24/7 Operations Helpdesk</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>Dedicated SLA Consultation</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>Free Pilot Proof-of-Concept</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white/95 border border-slate-200/90 rounded-xl p-3 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-[#0e6b38] shrink-0" />
                    <span>Strict NDA &amp; Security Compliance</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href="#contact-form-section"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Send Project Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:+918439370893"
                    className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 text-sm font-bold shadow-xs hover:border-slate-300 transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#0e6b38]" />
                    <span>Call +91 8439370893</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Contact Hero Visual Card (5 cols) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 group">
                  <img
                    src={contactHeroImg}
                    alt="Abdiva Infotech Client Operations Consultation Hub"
                    className="w-full h-80 sm:h-96 lg:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent pointer-events-none" />

                  {/* Top-right floating badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white shadow-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>24/7 Support Desk</span>
                    </span>
                  </div>

                  {/* Bottom info banner */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold mb-1">
                      Direct Executive Consultation
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      Tailored BPO &amp; High-Volume Digitization Architectures
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      Connect directly with operational architects for custom SLAs and volume pricing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Content Grid */}
        <section id="contact-form-section" className="py-16 sm:py-20 bg-slate-50/60 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start text-left">
              {/* Left Column: Office Address & Company Credentials (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                {/* Corporate Address Card */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#0e6b38] border border-emerald-200 flex items-center justify-center shadow-xs">
                    <Building2 className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <div>
                    <span className="text-xs font-mono font-bold text-[#0e6b38] uppercase tracking-wider">
                      HEADQUARTERS &amp; OPERATIONS FACILITY
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                      Abdiva Infotech Pvt Ltd
                    </h3>
                  </div>

                  {/* Address Block */}
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#0e6b38] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-900 block">
                        Registered Office Address:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                        A-92, Ved Vyas Puri -Phase 1, Pocket A, Sector 2, Ansal's Sushant City, Meerut, Uttar Pradesh 250002, India
                      </p>
                    </div>
                  </div>

                  {/* Phone & Email Block */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <Phone className="w-4.5 h-4.5 text-[#0e6b38] shrink-0" />
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">Mobile</span>
                        <a href="tel:+918439370893" className="text-xs font-bold text-slate-800 hover:text-[#0e6b38] font-mono">
                          +91 8439370893
                        </a>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <Mail className="w-4.5 h-4.5 text-[#0e6b38] shrink-0" />
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">Email</span>
                        <a href="mailto:info@abdivainfotech.com" className="text-xs font-bold text-slate-800 hover:text-[#0e6b38] font-mono">
                          info@abdivainfotech.com
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="space-y-3 pt-1 border-t border-slate-100 text-xs sm:text-sm">
                    <div className="flex items-center gap-3 text-slate-700">
                      <Clock className="w-4.5 h-4.5 text-[#0e6b38] shrink-0" />
                      <div>
                        <strong>Operations Center:</strong> 24/7 Redundant Shifts
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-slate-700">
                      <Globe className="w-4.5 h-4.5 text-[#0e6b38] shrink-0" />
                      <div>
                        <strong>Corporate Office:</strong> Mon - Sat (9:00 AM - 6:30 PM IST)
                      </div>
                    </div>
                  </div>

                  {/* Security Compliance Seal */}
                  <div className="pt-2 flex items-center gap-2.5 text-xs text-slate-500 font-medium">
                    <ShieldCheck className="w-4.5 h-4.5 text-[#0e6b38]" />
                    <span>ISO 9001 &amp; ISO 27001 Certified Operations Center</span>
                  </div>
                </div>

                {/* Operator Portal Quick Access */}
                <div className="p-5 rounded-2xl bg-slate-900 text-white shadow-lg space-y-3">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    Looking for Operator Workspace?
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Registered operators handling active medical or telecom queues can log in directly to the secure production portal.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("/login")}
                    className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#0e6b38] hover:bg-[#0b542c] px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    <span>Go to Operator Login</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Consultation & Proposal Form (7 cols) */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">
                    Send Us an Inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Fill out the form below to receive a detailed service proposal, volume pricing, and turnaround estimates.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-[#0e6b38] mx-auto" />
                    <h4 className="text-lg font-bold text-slate-900">
                      Inquiry Received Successfully!
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                      Thank you for contacting Abdiva Infotech Pvt Ltd. Our operations manager will review your requirements and reach out within 24 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Strict B2B Notice Above Form */}
                    <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-left space-y-1.5 shadow-2xs">
                      <div className="flex items-center gap-2 text-amber-950 font-bold text-xs sm:text-sm">
                        <AlertOctagon className="w-4 h-4 text-amber-700 shrink-0" />
                        <span>B2B Commercial Inquiries Only &mdash; Not a Job Application Portal</span>
                      </div>
                      <p className="text-xs text-amber-900 leading-relaxed font-normal">
                        Abdiva Infotech Pvt Ltd provides Data Entry Projects strictly for business purposes to registered companies, agencies, and business associates.
                        <strong className="font-bold text-red-700"> We do not offer jobs, employment, vacancies, or work-from-home salary positions.</strong> Job inquiries and resume submissions will not be processed.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={150}
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Rajesh Sharma"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e6b38] text-xs sm:text-sm text-slate-800"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          maxLength={254}
                          value={formData.workEmail}
                          onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                          placeholder="e.g. rajesh@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e6b38] text-xs sm:text-sm text-slate-800"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          Contact Phone Number
                        </label>
                        <input
                          type="tel"
                          maxLength={50}
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e6b38] text-xs sm:text-sm text-slate-800"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          Project Category *
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e6b38] text-xs sm:text-sm text-slate-800 bg-white"
                        >
                          <option>Online Data Entry Projects</option>
                          <option>Offline Data Entry Projects</option>
                          <option>Medical Data Entry Projects</option>
                          <option>Telecom Data Entry Projects</option>
                          <option>International Data Entry Projects</option>
                          <option>Excel and PDF Data Processing</option>
                          <option>Non-Voice BPO Projects</option>
                          <option>Dedicated Managed Workforce Pod</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700">
                        Project Scope &amp; Estimated Monthly Volume
                      </label>
                      <textarea
                        rows={4}
                        required
                        maxLength={5000}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please describe your daily/monthly document volume, current turnaround requirements, and any specific compliance needs..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e6b38] text-xs sm:text-sm text-slate-800"
                      />
                    </div>

                    {submitError && (
                      <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <span>{isSubmitting ? "Submitting..." : "Submit Project Inquiry"}</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Google Map & Contact Cards Section (Matching Reference Image) */}
        <OfficeMapLocationSection />
      </main>

      <Footer />
    </div>
  );
}
