import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Send,
  User,
  MapPin,
  Phone,
  Mail,
  Globe,
  AtSign,
  ChevronDown,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CREATOR_KIT_ITEMS } from '../data/campaignData';

const SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbzppHQKrguPLxJ6xx_N7zZbsLcEjU2QHZnUh0w3D_Ls-Lq9sKpBv0WCThyTfu4q0wf5/exec'

const INITIAL_FORM = {
  fullName: '',
  city: '',
  phone: '',
  email: '',
  socialPlatform: '',
  socialHandle: '',
};

export default function CreatorKitPage({ onBackHome }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [registrationId, setRegistrationId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = {
      name: formData.fullName.trim(),
      city: formData.city.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      platform: formData.socialPlatform.trim(),
      handle: formData.socialHandle.trim(),
    };

    if (
      !payload.name ||
      !payload.city ||
      !payload.phone ||
      !payload.email ||
      !payload.platform ||
      !payload.handle
    ) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}. Please try again.`);
      }

      const result = await response.json().catch(() => null);
      if (!result || result.success !== true) {
        throw new Error(
          result?.message || 'Unable to confirm registration in Google Sheets.'
        );
      }

      setRegistrationId(result.registrationId || '');
      setSubmitted(true);
    } catch (error) {
      console.error('Registration error:', error);
      setErrorMsg(error?.message || 'Unable to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setRegistrationId('');
    setErrorMsg('');
    setFormData(INITIAL_FORM);
  };

  const inputClasses =
    'w-full rounded-xl border border-[var(--border-dark)] bg-[#101014] pl-11 pr-4 py-3.5 text-sm text-[var(--text-ivory)] placeholder:text-[var(--text-muted)]/55 focus:border-[var(--gold)] focus:bg-[#141418] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 transition-all';
  const labelClasses =
    'block text-xs font-medium tracking-wide text-[var(--text-ivory)]/85 mb-2';

  return (
    <section className="min-h-screen pt-22 pb-16 sm:pt-28 sm:pb-24 bg-[var(--bg-black)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back to Home Breadcrumb */}
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onBackHome()}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-gold)] bg-[var(--gold-soft)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--gold-bright)] hover:bg-[var(--gold)] hover:text-[#0B0B0D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>

        {/* Two-Column Split: Creator Kit Guidelines (Left) + Neat Registration Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: CREATOR KIT GUIDELINES */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeader
              eyebrow="Official Resources"
              title="Creator"
              highlight="Kit"
              description="Everything creators need to align their reels with the official My City Coupons Vizag Creator Contest guidelines."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CREATOR_KIT_ITEMS.map((kit) => (
                <div
                  key={kit.title}
                  className="rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:border-[var(--border-gold)]"
                >
                  <span className="inline-block rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3 py-1 text-[11px] font-medium text-[var(--gold-bright)]">
                    {kit.tag}
                  </span>
                  <h3 className="mt-3.5 text-base font-bold text-[var(--text-ivory)]">
                    {kit.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {kit.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-muted)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: POLISHED CONTEST REGISTRATION FORM */}
          <div className="lg:col-span-6 lg:mt-44 lg:sticky lg:top-32">
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[var(--border-gold)] bg-[var(--bg-card)] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
              {/* Subtle Gold Top Accent Bar */}
              <div className="h-1 w-full bg-gradient-to-r from-[#B69121] via-[#F5D061] to-[#D4AF37]" />

              <div className="p-6 sm:p-8 lg:p-9">
                <div className="pb-6 mb-6 border-b border-[var(--border-dark)]">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-bright)]">
                    Contest Registration
                  </span>
                  <h2 className="mt-3 text-2xl sm:text-[28px] font-bold tracking-tight text-[var(--text-ivory)]">
                    Register for{' '}
                    <span className="text-[var(--gold-bright)]">Vizag Creator Contest</span>
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                    Enter your details below to join the contest.
                  </p>
                </div>

                {submitted ? (
                  <div className="rounded-2xl border border-[var(--border-gold)]/70 bg-[#101014] p-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gold-soft)] border border-[var(--border-gold)] text-[var(--gold-bright)]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[var(--text-ivory)]">
                      Registration Confirmed!
                    </h3>
                    {registrationId && (
                      <p className="mt-2 inline-block rounded-lg border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3.5 py-1.5 text-xs font-bold tracking-wider text-[var(--gold-bright)]">
                        ID: {registrationId}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      Thank you,{' '}
                      <span className="font-semibold text-[var(--gold-bright)]">
                        {formData.fullName}
                      </span>{' '}
                      ({formData.socialPlatform}: {formData.socialHandle}). Your registration
                      for the Vizag Creator Contest has been saved.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 inline-flex items-center justify-center rounded-xl bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-[var(--gold-bright)] transition-colors cursor-pointer"
                    >
                      Register Another Entry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Row 1: Name & City */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label htmlFor="reg-name" className={labelClasses}>
                          Name <span className="text-[var(--gold)]">*</span>
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gold)]/80" />
                          <input
                            id="reg-name"
                            type="text"
                            required
                            spellCheck={false}
                            autoCorrect="off"
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={(e) =>
                              setFormData({ ...formData, fullName: e.target.value })
                            }
                            className={inputClasses}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="reg-city" className={labelClasses}>
                          City <span className="text-[var(--gold)]">*</span>
                        </label>
                        <div className="relative">
                          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gold)]/80" />
                          <input
                            id="reg-city"
                            type="text"
                            required
                            spellCheck={false}
                            autoCorrect="off"
                            placeholder="Enter your city"
                            value={formData.city}
                            onChange={(e) =>
                              setFormData({ ...formData, city: e.target.value })
                            }
                            className={inputClasses}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 2: Phone & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label htmlFor="reg-phone" className={labelClasses}>
                          Phone Number <span className="text-[var(--gold)]">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gold)]/80" />
                          <input
                            id="reg-phone"
                            type="tel"
                            required
                            spellCheck={false}
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            className={inputClasses}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="reg-email" className={labelClasses}>
                          Email <span className="text-[var(--gold)]">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gold)]/80" />
                          <input
                            id="reg-email"
                            type="email"
                            required
                            spellCheck={false}
                            autoCorrect="off"
                            autoCapitalize="none"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className={inputClasses}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Social Media Platform & Handle */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label htmlFor="reg-platform" className={labelClasses}>
                          Social Media Platform <span className="text-[var(--gold)]">*</span>
                        </label>
                        <div className="relative">
                          <Globe className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gold)]/80" />
                          <select
                            id="reg-platform"
                            required
                            value={formData.socialPlatform}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                socialPlatform: e.target.value,
                              })
                            }
                            className={`w-full rounded-xl border border-[var(--border-dark)] bg-[#101014] pl-11 pr-10 py-3.5 text-sm appearance-none cursor-pointer focus:border-[var(--gold)] focus:bg-[#141418] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 transition-all ${
                              formData.socialPlatform
                                ? 'text-[var(--text-ivory)]'
                                : 'text-[#7F7B72]'
                            }`}
                          >
                            <option value="" disabled hidden>
                              Select platform
                            </option>
                            <option value="Instagram" className="bg-[#141418] text-[#F8F6F0]">
                              Instagram
                            </option>
                            <option value="YouTube" className="bg-[#141418] text-[#F8F6F0]">
                              YouTube
                            </option>
                            <option value="Facebook" className="bg-[#141418] text-[#F8F6F0]">
                              Facebook
                            </option>
                            <option value="X (Twitter)" className="bg-[#141418] text-[#F8F6F0]">
                              X (Twitter)
                            </option>
                            <option value="Snapchat" className="bg-[#141418] text-[#F8F6F0]">
                              Snapchat
                            </option>
                            <option value="Other" className="bg-[#141418] text-[#F8F6F0]">
                              Other
                            </option>
                          </select>
                          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="reg-handle" className={labelClasses}>
                          Social Media Handle Name <span className="text-[var(--gold)]">*</span>
                        </label>
                        <div className="relative">
                          <AtSign className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--gold)]/80" />
                          <input
                            id="reg-handle"
                            type="text"
                            required
                            spellCheck={false}
                            autoCorrect="off"
                            autoCapitalize="none"
                            placeholder="Enter your handle name"
                            value={formData.socialHandle}
                            onChange={(e) =>
                              setFormData({ ...formData, socialHandle: e.target.value })
                            }
                            className={inputClasses}
                          />
                        </div>
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-[var(--gold)] px-6 py-4 text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0B0B0D] shadow-[0_12px_30px_rgba(212,175,55,0.28)] hover:bg-[var(--gold-bright)] disabled:opacity-70 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Register for the Contest
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
