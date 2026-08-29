import React, { useState } from 'react';
import { 
  Send, 
  Sparkles, 
  Mail, 
  ArrowUpRight, 
  CheckCircle2, 
  Terminal, 
  AlertCircle, 
  Copy, 
  Check,
  Clock
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'AI_PROJECT',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const directEmail = 'abishek.ai.dev@gmail.com';

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email format (e.g. name@domain.com).';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please enter a message outline.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters long.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulated frontend submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        category: 'AI_PROJECT',
        message: ''
      });
      setErrors({});
    }, 700);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(directEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 lg:py-36 relative tech-grid overflow-hidden border-t border-white/[0.08]">
      {/* Background ambient blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-violet-600/15 rounded-full blur-[180px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Links & Brand Statement */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-mono font-semibold text-violet-300 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>INITIATE CONTACT</span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
                LET'S BUILD<br />
                <span className="text-gradient-violet">SOMETHING MEANINGFUL.</span>
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-sans pt-2">
                "Have an idea, project or opportunity? Let's connect and build something meaningful."
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              
              {/* Copyable Email Box */}
              <div className="glass-card rounded-2xl p-4 border border-white/[0.08] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 block uppercase">Direct Inquiry</span>
                    <span className="text-xs font-mono font-bold text-white">
                      {directEmail}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-slate-300 flex items-center gap-1.5 transition-all"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social / Developer Links */}
              <div className="grid grid-cols-2 gap-3">
                <div className="glass-card rounded-2xl p-4 border border-white/[0.08] flex items-center justify-between text-slate-300 group">
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-violet-400" />
                    <span className="text-xs font-bold font-sans">GitHub</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">Connected</span>
                </div>

                <div className="glass-card rounded-2xl p-4 border border-white/[0.08] flex items-center justify-between text-slate-300 group">
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4 h-4 text-blue-400" />
                    <span className="text-xs font-bold font-sans">LinkedIn</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">Connected</span>
                </div>
              </div>

            </div>

            {/* Founder Status Badge */}
            <div className="p-4 rounded-xl bg-[#050509]/60 border border-white/[0.06] flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
              <div className="text-xs font-mono text-slate-400">
                Founder Status: <span className="text-white font-semibold">Available for AI & Full-Stack Projects</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form with Validation */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-7 sm:p-10 border border-white/[0.1] bg-[#080B18]/90 backdrop-blur-2xl shadow-2xl relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
                <div>
                  <h3 className="text-lg font-bold text-white font-sans">
                    Send Transmission
                  </h3>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    Direct routing to A.ABISHEK's engineering inbox
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400">
                  <Terminal className="w-4 h-4" />
                </div>
              </div>

              {isSuccess ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white font-sans">
                    Thanks! Your message has been received.
                  </h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto font-sans leading-relaxed">
                    Your transmission has been validated and recorded. A.ABISHEK will get back to you promptly.
                  </p>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  
                  {/* Name & Email Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                        Your Name <span className="text-violet-400">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Alex Miller"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: null });
                        }}
                        className={`w-full bg-[#050509] border ${
                          errors.name ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-white/[0.1] focus:border-violet-500'
                        } rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-colors`}
                      />
                      {errors.name && (
                        <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                        Your Email <span className="text-violet-400">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="alex@enterprise.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: null });
                        }}
                        className={`w-full bg-[#050509] border ${
                          errors.email ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-white/[0.1] focus:border-violet-500'
                        } rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none transition-colors`}
                      />
                      {errors.email && (
                        <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* Inquiry Category */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#050509] border border-white/[0.1] focus:border-violet-500 rounded-xl px-4 py-3 text-xs font-mono text-white focus:outline-none transition-colors"
                    >
                      <option value="AI_PROJECT">AI / ML Development Project</option>
                      <option value="FULLSTACK">Full-Stack Web Platform</option>
                      <option value="BEESYNC">BeeSync Collaboration / Integration</option>
                      <option value="CAREER">Engineering Opportunity / Role</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 uppercase tracking-wider block">
                      Message <span className="text-violet-400">*</span>
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Outline your project scope, technical requirements, or opportunity..."
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: null });
                      }}
                      className={`w-full bg-[#050509] border ${
                        errors.message ? 'border-rose-500 ring-1 ring-rose-500/30' : 'border-white/[0.1] focus:border-violet-500'
                      } rounded-xl p-4 text-xs text-white placeholder-slate-600 focus:outline-none transition-colors resize-none`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border border-violet-400/30 shadow-[0_0_30px_rgba(109,40,217,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] flex items-center justify-center gap-2.5 transition-all duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Validating & Processing...</span>
                    ) : (
                      <>
                        <span>SEND MESSAGE</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="text-center pt-1">
                    <span className="text-[10px] font-mono text-slate-500">
                      * Frontend Demo Mode: Form validated locally. Ready to connect to backend email service.
                    </span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
