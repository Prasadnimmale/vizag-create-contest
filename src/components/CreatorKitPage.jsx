import React, { useState } from 'react';
import {
  ArrowLeft,
  User,
  Store,
  CheckCircle2,
  Send,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CREATOR_KIT_ITEMS } from '../data/campaignData';

const INITIAL_USER_FORM = {
  fullName: '',
  instagramHandle: '',
  phone: '',
  email: '',
  category: 'City Discovery',
  area: '',
};

const INITIAL_VENDOR_FORM = {
  businessName: '',
  contactName: '',
  businessCategory: 'Restaurants & Cafes',
  phone: '',
  email: '',
  location: '',
  offerDetails: '',
};

export default function CreatorKitPage({ onBackHome }) {
  const [activeTab, setActiveTab] = useState('user'); // 'user' | 'vendor'
  const [userForm, setUserForm] = useState(INITIAL_USER_FORM);
  const [vendorForm, setVendorForm] = useState(INITIAL_VENDOR_FORM);
  const [submittedType, setSubmittedType] = useState(null);

  const handleUserSubmit = (e) => {
    e.preventDefault();
    setSubmittedType('user');
  };

  const handleVendorSubmit = (e) => {
    e.preventDefault();
    setSubmittedType('vendor');
  };

  const handleReset = () => {
    setSubmittedType(null);
    setUserForm(INITIAL_USER_FORM);
    setVendorForm(INITIAL_VENDOR_FORM);
  };

  const inputClasses =
    'w-full rounded-xl border border-[var(--border-dark)] bg-[var(--bg-black)] px-4 py-3 text-sm text-[var(--text-ivory)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--gold)] focus:outline-none focus:ring-1 focus:ring-[var(--gold)] transition-colors';
  const labelClasses =
    'block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5';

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

        {/* Two-Column Split: Creator Kit Matter (Left) + Registration Forms (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: CREATOR KIT MATTER */}
          <div className="lg:col-span-6 space-y-8">
            <SectionHeader
              eyebrow="Official Resources"
              title="Creator"
              highlight="Kit"
              description="Everything creators need to align their reels with the official My City Coupons Vizag Creator Contest guidelines."
            />

            {/* 2x2 Creator Kit Guideline Cards */}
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

          {/* RIGHT COLUMN: USER & VENDOR REGISTRATION FORM */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-2xl sm:rounded-3xl border border-[var(--border-gold)] bg-[var(--bg-card)] p-5 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--gold-bright)]">
                  Contest Registration
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[var(--text-ivory)]">
                  Register for{' '}
                  <span className="text-[var(--gold-bright)]">Vizag Creator Contest</span>
                </h2>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Choose your registration type below to submit your creator or vendor details.
                </p>
              </div>

              {/* Tab Switcher: Users / Creators vs Vendors */}
              <div
                className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border-dark)] bg-[var(--bg-black)] p-1.5 mb-7"
                role="tablist"
                aria-label="Registration type"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'user'}
                  onClick={() => {
                    setActiveTab('user');
                    setSubmittedType(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-lg py-3 px-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === 'user'
                      ? 'bg-[var(--gold)] text-[#0B0B0D] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-ivory)]'
                  }`}
                >
                  <User className="h-4 w-4" />
                  User / Creator
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'vendor'}
                  onClick={() => {
                    setActiveTab('vendor');
                    setSubmittedType(null);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-lg py-3 px-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === 'vendor'
                      ? 'bg-[var(--gold)] text-[#0B0B0D] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-ivory)]'
                  }`}
                >
                  <Store className="h-4 w-4" />
                  Vendor / Business
                </button>
              </div>

              {/* Submitted Confirmation State */}
              {submittedType ? (
                <div className="rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-black)] p-7 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--gold-soft)] border border-[var(--border-gold)] text-[var(--gold-bright)]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[var(--text-ivory)]">
                    {submittedType === 'user'
                      ? 'Creator Registration Preview Saved'
                      : 'Vendor Registration Preview Saved'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    Thank you,{' '}
                    <span className="font-semibold text-[var(--gold-bright)]">
                      {submittedType === 'user' ? userForm.fullName : vendorForm.businessName}
                    </span>
                    . This is a Phase 1 static prototype preview — live registration
                    processing will be connected in Phase 2.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center justify-center rounded-xl bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[#0B0B0D] hover:bg-[var(--gold-bright)] transition-colors cursor-pointer"
                  >
                    Submit Another Registration
                  </button>
                </div>
              ) : activeTab === 'user' ? (
                /* USER / CREATOR REGISTRATION FORM */
                <form onSubmit={handleUserSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="user-name" className={labelClasses}>
                        Full Name *
                      </label>
                      <input
                        id="user-name"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={userForm.fullName}
                        onChange={(e) =>
                          setUserForm({ ...userForm, fullName: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="user-handle" className={labelClasses}>
                        Instagram Handle *
                      </label>
                      <input
                        id="user-handle"
                        type="text"
                        required
                        placeholder="@yourhandle"
                        value={userForm.instagramHandle}
                        onChange={(e) =>
                          setUserForm({ ...userForm, instagramHandle: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="user-phone" className={labelClasses}>
                        Phone Number *
                      </label>
                      <input
                        id="user-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={userForm.phone}
                        onChange={(e) =>
                          setUserForm({ ...userForm, phone: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="user-email" className={labelClasses}>
                        Email Address *
                      </label>
                      <input
                        id="user-email"
                        type="email"
                        required
                        placeholder="creator@example.com"
                        value={userForm.email}
                        onChange={(e) =>
                          setUserForm({ ...userForm, email: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="user-category" className={labelClasses}>
                        Reel Category *
                      </label>
                      <select
                        id="user-category"
                        value={userForm.category}
                        onChange={(e) =>
                          setUserForm({ ...userForm, category: e.target.value })
                        }
                        className={inputClasses}
                      >
                        <option value="City Discovery">City Discovery</option>
                        <option value="Food & Lifestyle">Food &amp; Lifestyle</option>
                        <option value="Comedy & Shopping">Comedy &amp; Shopping</option>
                        <option value="Fashion & Retail">Fashion &amp; Retail</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="user-area" className={labelClasses}>
                        Area in Visakhapatnam *
                      </label>
                      <input
                        id="user-area"
                        type="text"
                        required
                        placeholder="e.g. MVP Colony, RK Beach, Madhurawada"
                        value={userForm.area}
                        onChange={(e) =>
                          setUserForm({ ...userForm, area: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--gold)] px-6 py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-[#0B0B0D] shadow-[0_10px_28px_rgba(212,175,55,0.28)] hover:bg-[var(--gold-bright)] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Register as User / Creator
                  </button>
                </form>
              ) : (
                /* VENDOR / BUSINESS REGISTRATION FORM */
                <form onSubmit={handleVendorSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="vendor-business" className={labelClasses}>
                        Business / Brand Name *
                      </label>
                      <input
                        id="vendor-business"
                        type="text"
                        required
                        placeholder="Enter business name"
                        value={vendorForm.businessName}
                        onChange={(e) =>
                          setVendorForm({ ...vendorForm, businessName: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="vendor-contact" className={labelClasses}>
                        Owner / Contact Person *
                      </label>
                      <input
                        id="vendor-contact"
                        type="text"
                        required
                        placeholder="Contact person name"
                        value={vendorForm.contactName}
                        onChange={(e) =>
                          setVendorForm({ ...vendorForm, contactName: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="vendor-category" className={labelClasses}>
                        Business Category *
                      </label>
                      <select
                        id="vendor-category"
                        value={vendorForm.businessCategory}
                        onChange={(e) =>
                          setVendorForm({
                            ...vendorForm,
                            businessCategory: e.target.value,
                          })
                        }
                        className={inputClasses}
                      >
                        <option value="Restaurants & Cafes">Restaurants &amp; Cafes</option>
                        <option value="Fashion & Boutiques">Fashion &amp; Boutiques</option>
                        <option value="Jewellery & Textiles">Jewellery &amp; Textiles</option>
                        <option value="Salons & Beauty">Salons &amp; Beauty</option>
                        <option value="Hotels & Hospitality">Hotels &amp; Hospitality</option>
                        <option value="Electronics & Retail">Electronics &amp; Retail</option>
                        <option value="Healthcare & Fitness">Healthcare &amp; Fitness</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="vendor-phone" className={labelClasses}>
                        Business Phone *
                      </label>
                      <input
                        id="vendor-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={vendorForm.phone}
                        onChange={(e) =>
                          setVendorForm({ ...vendorForm, phone: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="vendor-email" className={labelClasses}>
                        Business Email *
                      </label>
                      <input
                        id="vendor-email"
                        type="email"
                        required
                        placeholder="business@example.com"
                        value={vendorForm.email}
                        onChange={(e) =>
                          setVendorForm({ ...vendorForm, email: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="vendor-location" className={labelClasses}>
                        Store Location in Vizag *
                      </label>
                      <input
                        id="vendor-location"
                        type="text"
                        required
                        placeholder="e.g. Siripuram, Dwaraka Nagar, Beach Road"
                        value={vendorForm.location}
                        onChange={(e) =>
                          setVendorForm({ ...vendorForm, location: e.target.value })
                        }
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="vendor-offer" className={labelClasses}>
                      Proposed Coupon / Offer Details *
                    </label>
                    <textarea
                      id="vendor-offer"
                      rows={3}
                      required
                      placeholder="Describe the offer you would like to feature on My City Coupons"
                      value={vendorForm.offerDetails}
                      onChange={(e) =>
                        setVendorForm({ ...vendorForm, offerDetails: e.target.value })
                      }
                      className={inputClasses}
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--gold)] px-6 py-4 text-sm sm:text-base font-bold uppercase tracking-wide text-[#0B0B0D] shadow-[0_10px_28px_rgba(212,175,55,0.28)] hover:bg-[var(--gold-bright)] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Register as Vendor / Business
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
