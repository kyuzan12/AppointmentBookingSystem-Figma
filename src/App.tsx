import { useState, type ReactNode } from "react";

type Screen =
  | "landing"
  | "staff-login"
  | "booking"
  | "review"
  | "success"
  | "status"
  | "dashboard"
  | "appointments"
  | "calendar"
  | "availability"
  | "patients"
  | "helpline"
  | "provider-dashboard"
  | "provider-appointments"
  | "provider-calendar"
  | "admin-dashboard"
  | "staff-accounts"
  | "services-settings"
  | "audit-trail";

type IconName =
  | "arrow"
  | "back"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "dashboard"
  | "document"
  | "logout"
  | "menu"
  | "people"
  | "phone"
  | "print"
  | "search"
  | "shield"
  | "user";

const iconPaths: Record<IconName, ReactNode> = {
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  back: <><path d="m15 18-6-6 6-6" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  dashboard: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  document: <><path d="M6 3h9l3 3v15H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3M15 4h5v16h-5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a5 5 0 0 1 10 0v2M16 4a3 3 0 0 1 0 6M17 13a5 5 0 0 1 4 5v2" /></>,
  phone: <path d="M6.6 3h3l1.5 4-2 1.6a14 14 0 0 0 6.3 6.3l1.6-2 4 1.5v3A2.6 2.6 0 0 1 18.4 20 15.4 15.4 0 0 1 4 5.6 2.6 2.6 0 0 1 6.6 3Z" />,
  print: <><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" /><path d="M7 14h10v7H7z" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.4 3.2 7.6 7.5 9.5 4.3-1.9 7.5-5.1 7.5-9.5V6z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`brand-mark ${light ? "bg-white/15 text-white" : ""}`}>
        <Icon name="shield" size={25} />
      </div>
      <div>
        <div className={`font-extrabold leading-none tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
          Digi<span className={light ? "text-teal-200" : "text-teal-700"}>HIDE</span>
        </div>
        <div className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.13em] ${light ? "text-teal-100" : "text-slate-500"}`}>
          Appointment System
        </div>
      </div>
    </div>
  );
}

function PrimaryButton({
  children,
  onClick,
  icon = "arrow",
  className = "",
}: {
  children: ReactNode;
  onClick: () => void;
  icon?: IconName;
  className?: string;
}) {
  return (
    <button className={`primary-btn ${className}`} onClick={onClick}>
      <span>{children}</span>
      <Icon name={icon} size={21} />
    </button>
  );
}

function MobileHeader({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack: () => void;
  right?: ReactNode;
}) {
  return (
    <header className="mobile-header">
      <button className="icon-button" onClick={onBack} aria-label="Go back">
        <Icon name="back" />
      </button>
      <h1>{title}</h1>
      <div className="w-11">{right}</div>
    </header>
  );
}

function Stepper({ active }: { active: number }) {
  const labels = ["Service", "Doctor", "Schedule", "Details"];
  return (
    <div className="px-5 pb-5 pt-3">
      <div className="relative flex justify-between">
        <div className="absolute left-5 right-5 top-4 h-0.5 bg-slate-200" />
        <div
          className="absolute left-5 top-4 h-0.5 bg-teal-600 transition-all"
          style={{ width: `${((active - 1) / 3) * 82}%` }}
        />
        {labels.map((label, index) => {
          const step = index + 1;
          const complete = step < active;
          const current = step === active;
          return (
            <div className="relative z-10 flex w-16 flex-col items-center" key={label}>
              <div className={`step-dot ${complete || current ? "active" : ""}`}>
                {complete ? <Icon name="check" size={16} /> : step}
              </div>
              <span className={`mt-2 text-[11px] font-semibold ${current ? "text-teal-700" : "text-slate-500"}`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const serviceCategories = [
  {
    title: "Medical Services",
    subtitle: "Doctor consultation and health assessment",
    services: ["General Consultation", "Medical Assessment"],
  },
  {
    title: "Treatment & Rehabilitation",
    subtitle: "Recovery care and guided therapy",
    services: ["Individual Counseling", "Group Therapy"],
  },
  {
    title: "Aftercare Services",
    subtitle: "Continued support after treatment",
    services: ["Follow-up Session", "Family Counseling"],
  },
];

function Booking({ onBack, onReview }: { onBack: () => void; onReview: () => void }) {
  const [step, setStep] = useState(1);
  const [expanded, setExpanded] = useState(0);
  const [service, setService] = useState("General Consultation");
  const [doctor, setDoctor] = useState("Any available doctor");
  const [time, setTime] = useState("9:30 AM");

  const next = () => setStep((value) => Math.min(4, value + 1));
  const previous = () => (step === 1 ? onBack() : setStep((value) => value - 1));

  return (
    <div className="mobile-shell bg-slate-50">
      <MobileHeader title="Book an Appointment" onBack={previous} />
      <Stepper active={step} />
      <main className="flex-1 px-5 pb-32">
        {step === 1 && (
          <section>
            <p className="eyebrow">Step 1 of 4</p>
            <h2 className="screen-title">What service do you need?</h2>
            <p className="screen-copy">Choose the service that best matches your concern.</p>
            <div className="mt-6 space-y-3">
              {serviceCategories.map((category, categoryIndex) => (
                <div className="category-card" key={category.title}>
                  <button
                    className="flex w-full items-center gap-3 p-4 text-left"
                    onClick={() => setExpanded(expanded === categoryIndex ? -1 : categoryIndex)}
                  >
                    <span className="service-icon">
                      <Icon name={categoryIndex === 0 ? "shield" : categoryIndex === 1 ? "people" : "calendar"} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <strong className="block text-[15px] text-slate-900">{category.title}</strong>
                      <span className="mt-0.5 block text-xs leading-snug text-slate-500">{category.subtitle}</span>
                    </span>
                    <span className={`text-slate-400 transition ${expanded === categoryIndex ? "rotate-90" : ""}`}>
                      <Icon name="chevron" size={18} />
                    </span>
                  </button>
                  {expanded === categoryIndex && (
                    <div className="grid gap-2 border-t border-slate-100 p-3">
                      {category.services.map((item) => (
                        <button
                          key={item}
                          onClick={() => setService(item)}
                          className={`select-row ${service === item ? "selected" : ""}`}
                        >
                          <span>{item}</span>
                          <span className="radio-dot">{service === item && <span />}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <p className="eyebrow">Step 2 of 4</p>
            <h2 className="screen-title">Choose a doctor</h2>
            <p className="screen-copy">Select a doctor, or let us find the soonest available one.</p>
            <div className="mt-6 space-y-3">
              {[
                ["Any available doctor", "Get the earliest available schedule", ""],
                ["Dr. Maria Santos", "General Medicine", "MS"],
                ["Dr. Jose Ramirez", "Treatment & Rehabilitation", "JR"],
                ["Dr. Ana Villanueva", "Counseling Services", "AV"],
              ].map(([name, specialty, initials]) => (
                <button
                  key={name}
                  onClick={() => setDoctor(name)}
                  className={`doctor-card ${doctor === name ? "selected" : ""}`}
                >
                  <span className={`avatar ${!initials ? "bg-teal-100 text-teal-700" : ""}`}>
                    {initials || <Icon name="clock" size={24} />}
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <strong className="block text-[15px] text-slate-900">{name}</strong>
                    <span className="mt-1 block text-xs text-slate-500">{specialty}</span>
                  </span>
                  <span className="radio-dot">{doctor === name && <span />}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 3 && (
          <section>
            <p className="eyebrow">Step 3 of 4</p>
            <h2 className="screen-title">Select date and time</h2>
            <p className="screen-copy">Available schedules are shown below.</p>
            <div className="calendar-card mt-6">
              <div className="flex items-center justify-between px-2 pb-4">
                <button className="icon-button small" aria-label="Previous month"><Icon name="back" size={18} /></button>
                <strong className="text-[15px]">June 2025</strong>
                <button className="icon-button small" aria-label="Next month"><Icon name="chevron" size={18} /></button>
              </div>
              <div className="calendar-grid mb-2 text-[11px] font-bold uppercase text-slate-400">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <span key={day}>{day}</span>)}
              </div>
              <div className="calendar-grid">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map((day) => (
                  <button key={day} disabled={day < 9} className={day === 17 ? "date selected" : "date"}>
                    {day}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">Available times</h3>
                <span className="text-xs font-medium text-slate-500">Tuesday, June 17</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["8:00 AM", "9:30 AM", "10:30 AM", "1:00 PM", "2:30 PM", "3:30 PM"].map((slot) => (
                  <button onClick={() => setTime(slot)} className={`time-slot ${time === slot ? "selected" : ""}`} key={slot}>
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {step === 4 && (
          <section>
            <p className="eyebrow">Step 4 of 4</p>
            <h2 className="screen-title">Tell us about the patient</h2>
            <p className="screen-copy">Please provide complete and correct information.</p>
            <div className="mt-6 space-y-4">
              <Field label="Full name" placeholder="Juan Dela Cruz" />
              <Field label="Contact number" placeholder="09XX XXX XXXX" type="tel" />
              <label className="field-label">
                Sex
                <select className="field-input" defaultValue="">
                  <option value="" disabled>Select sex</option>
                  <option>Male</option><option>Female</option><option>Prefer not to say</option>
                </select>
              </label>
              <Field label="Birth date" placeholder="MM / DD / YYYY" type="date" />
              <Field label="Complete address" placeholder="House no., street, barangay, city" />
              <label className="field-label">
                Purpose of visit
                <select className="field-input" defaultValue="First consultation">
                  <option>First consultation</option><option>Follow-up visit</option><option>Assessment</option>
                </select>
              </label>
              <label className="field-label">
                Additional notes <span className="font-normal text-slate-400">(optional)</span>
                <textarea className="field-input min-h-24 resize-none" placeholder="Share any important details here" />
              </label>
            </div>
          </section>
        )}
      </main>
      <div className="mobile-action-bar">
        <PrimaryButton onClick={step === 4 ? onReview : next}>
          {step === 4 ? "Review Appointment" : "Continue"}
        </PrimaryButton>
        <p className="mt-2 text-center text-[11px] text-slate-400">Your information is kept private and secure.</p>
      </div>
    </div>
  );
}

function Field({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <label className="field-label">
      {label}
      <input className="field-input" type={type} placeholder={placeholder} />
    </label>
  );
}

const reviewSections = [
  ["Service", [["Service", "General Consultation"], ["Doctor", "Any available doctor"]]],
  ["Schedule", [["Date", "Tuesday, June 17, 2025"], ["Time", "9:30 AM"]]],
  ["Patient", [["Name", "Juan Dela Cruz"], ["Contact", "0917 123 4567"], ["Sex", "Male"], ["Birth date", "March 8, 1994"]]],
  ["Visit details", [["Address", "123 Mabini St., Brgy. San Isidro, Quezon City"], ["Purpose", "First consultation"]]],
];

function Review({ onBack, onSubmit }: { onBack: () => void; onSubmit: () => void }) {
  return (
    <div className="mobile-shell bg-slate-50">
      <MobileHeader title="Review Appointment" onBack={onBack} />
      <main className="flex-1 px-5 pb-32 pt-5">
        <div className="rounded-2xl border border-teal-100 bg-teal-50 p-4">
          <div className="flex gap-3">
            <span className="mt-0.5 text-teal-700"><Icon name="document" /></span>
            <div>
              <h2 className="font-bold text-slate-900">Check your information</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">Make sure all details are correct before submitting.</p>
            </div>
          </div>
        </div>
        <div className="mt-5 space-y-3">
          {reviewSections.map(([title, rows]) => (
            <section className="review-card" key={title as string}>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-bold text-slate-900">{title as string}</h3>
                <button className="text-sm font-bold text-teal-700">Edit</button>
              </div>
              <div className="space-y-3">
                {(rows as string[][]).map(([label, value]) => (
                  <div className="grid grid-cols-[90px_1fr] gap-3 text-sm" key={label}>
                    <span className="text-slate-500">{label}</span>
                    <span className="font-semibold leading-snug text-slate-800">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
        <label className="mt-5 flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-600">
          <input type="checkbox" defaultChecked className="mt-1 size-4 accent-teal-700" />
          <span>I confirm that the information above is complete and correct.</span>
        </label>
      </main>
      <div className="mobile-action-bar">
        <PrimaryButton onClick={onSubmit} icon="check">Submit Appointment</PrimaryButton>
      </div>
    </div>
  );
}

function Success({ onHome }: { onHome: () => void }) {
  return (
    <div className="mobile-shell bg-white">
      <div className="flex justify-center px-5 py-6"><Brand /></div>
      <main className="flex-1 px-5 pb-8 text-center">
        <div className="success-check mx-auto mt-3"><Icon name="check" size={38} /></div>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">Appointment submitted</h1>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
          Please wait for approval. We will send an update to your contact number.
        </p>
        <div className="reference-card mt-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700">Reference code</p>
          <p className="mt-2 text-2xl font-extrabold tracking-[0.08em] text-slate-900">DH-250617-0842</p>
          <p className="mt-2 text-xs text-slate-500">Save this code to check your appointment status.</p>
        </div>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm">
          <StatusBadge status="Pending" />
          <div className="mt-5 space-y-4">
            <DetailRow icon="user" label="Patient" value="Juan Dela Cruz" />
            <DetailRow icon="document" label="Service" value="General Consultation" />
            <DetailRow icon="calendar" label="Date & time" value="June 17, 2025 · 9:30 AM" />
            <DetailRow icon="user" label="Doctor" value="Any available doctor" />
          </div>
        </div>
        <button className="secondary-btn mt-4 w-full"><Icon name="print" size={19} /> Print appointment slip</button>
        <button onClick={onHome} className="mt-5 text-sm font-bold text-teal-700">Back to home</button>
      </main>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-teal-700"><Icon name={icon} size={19} /></span>
      <div>
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rescheduled: "bg-blue-50 text-blue-700 border-blue-200",
    Cancelled: "bg-red-50 text-red-700 border-red-200",
    Completed: "bg-[#edf4ef] text-[#52705c] border-[#cdddcf]",
    "No-show": "bg-slate-100 text-slate-700 border-slate-300",
  };
  return <span className={`status-badge ${styles[status] || styles.Pending}`}><span className="size-1.5 rounded-full bg-current" />{status}</span>;
}

function CheckStatus({ onBack }: { onBack: () => void }) {
  const [searched, setSearched] = useState(false);
  return (
    <div className="mobile-shell bg-slate-50">
      <MobileHeader title="Check Appointment" onBack={onBack} />
      <main className="flex-1 px-5 py-6">
        <h2 className="screen-title">Check your status</h2>
        <p className="screen-copy">Enter the details used when booking your appointment.</p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="space-y-4">
            <Field label="Reference code" placeholder="Example: DH-250617-0842" />
            <Field label="Contact number" placeholder="09XX XXX XXXX" type="tel" />
          </div>
          <PrimaryButton className="mt-5" onClick={() => setSearched(true)} icon="search">Check Status</PrimaryButton>
        </div>
        {searched && (
          <section className="document-card mt-6">
            <div className="border-b border-dashed border-slate-200 pb-5 text-center">
              <Brand />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">Appointment record</p>
              <p className="mt-1 font-bold text-slate-900">DH-250617-0842</p>
            </div>
            <div className="py-5 text-center">
              <StatusBadge status="Approved" />
              <h3 className="mt-3 text-lg font-extrabold text-slate-900">Your appointment is approved</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-500">Please arrive 15 minutes before your schedule.</p>
            </div>
            <div className="space-y-4 border-t border-dashed border-slate-200 pt-5">
              <DetailRow icon="user" label="Patient" value="Juan Dela Cruz" />
              <DetailRow icon="document" label="Service" value="General Consultation" />
              <DetailRow icon="calendar" label="Schedule" value="June 17, 2025 · 9:30 AM" />
              <DetailRow icon="user" label="Doctor" value="Dr. Maria Santos" />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function Landing({ go }: { go: (screen: Screen) => void }) {
  return (
    <div className="mobile-shell overflow-hidden bg-white">
      <div className="relative bg-teal-800 px-6 pb-20 pt-8 text-white">
        <div className="absolute -right-20 -top-16 size-64 rounded-full border-[34px] border-white/5" />
        <Brand light />
        <div className="relative mt-16">
          <span className="inline-flex rounded-full border border-teal-400/40 bg-teal-700/50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-100">
            Simple. Secure. Accessible.
          </span>
          <h1 className="mt-5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em]">
            Your care starts with one simple step.
          </h1>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-teal-50/80">
            Book your visit to the treatment and rehabilitation center at a time that works for you.
          </p>
        </div>
      </div>
      <main className="relative -mt-8 flex flex-1 flex-col rounded-t-[30px] bg-white px-6 pb-7 pt-8">
        <div className="mb-6 grid grid-cols-3 gap-2">
          {[
            ["1", "Choose service"],
            ["2", "Pick schedule"],
            ["3", "Get confirmed"],
          ].map(([number, label]) => (
            <div className="text-center" key={number}>
              <span className="mx-auto flex size-8 items-center justify-center rounded-full bg-teal-50 text-xs font-extrabold text-teal-700">{number}</span>
              <span className="mt-2 block text-[11px] font-medium leading-tight text-slate-500">{label}</span>
            </div>
          ))}
        </div>
        <PrimaryButton onClick={() => go("booking")}>Start an Appointment</PrimaryButton>
        <button className="secondary-btn mt-3 w-full" onClick={() => go("status")}>
          <Icon name="search" size={20} /> Check Appointment Status
        </button>
        <div className="mt-auto pt-10 text-center">
          <p className="text-xs text-slate-400">For center personnel only</p>
          <button onClick={() => go("staff-login")} className="mt-2 text-sm font-bold text-teal-700 underline decoration-teal-200 underline-offset-4">
            Staff Log In
          </button>
        </div>
      </main>
    </div>
  );
}

const appointments = [
  ["DH-250617-0842", "Juan Dela Cruz", "General Consultation", "Jun 17, 2025", "9:30 AM", "Pending"],
  ["DH-250617-0839", "Liza Mendoza", "Individual Counseling", "Jun 17, 2025", "10:30 AM", "Approved"],
  ["DH-250616-0821", "Mark Reyes", "Medical Assessment", "Jun 18, 2025", "8:00 AM", "Rescheduled"],
  ["DH-250616-0818", "Rosa Garcia", "Follow-up Session", "Jun 18, 2025", "1:00 PM", "Completed"],
  ["DH-250615-0794", "Edwin Flores", "Family Counseling", "Jun 19, 2025", "2:30 PM", "Cancelled"],
  ["DH-250615-0789", "Nina Castro", "Group Therapy", "Jun 19, 2025", "3:30 PM", "No-show"],
];

const frontNav: [Screen, IconName, string][] = [
  ["dashboard", "dashboard", "Dashboard"],
  ["calendar", "calendar", "Calendar"],
  ["appointments", "document", "Appointments"],
  ["availability", "clock", "Doctor Availability"],
  ["patients", "people", "Patient Records"],
  ["helpline", "phone", "Helpline"],
];

const providerNav: [Screen, IconName, string][] = [
  ["provider-dashboard", "dashboard", "My Dashboard"],
  ["provider-appointments", "document", "My Appointments"],
  ["provider-calendar", "calendar", "My Calendar"],
];

const adminNav: [Screen, IconName, string][] = [
  ["admin-dashboard", "dashboard", "Dashboard"],
  ["staff-accounts", "people", "Staff Accounts"],
  ["services-settings", "document", "Services & Settings"],
  ["audit-trail", "clock", "Audit Trail"],
];

function getRole(screen: Screen) {
  if (screen.startsWith("provider-")) return "provider";
  if (screen.startsWith("admin-") || ["staff-accounts", "services-settings", "audit-trail"].includes(screen)) return "admin";
  return "front";
}

function Sidebar({ screen, go }: { screen: Screen; go: (screen: Screen) => void }) {
  const role = getRole(screen);
  const nav = role === "provider" ? providerNav : role === "admin" ? adminNav : frontNav;
  const person = role === "provider" ? ["MS", "Dr. Maria Santos", "Provider"] : role === "admin" ? ["AR", "Alex Reyes", "System Admin"] : ["AM", "Ana Molina", "Front Desk / Nurse"];
  return (
    <aside className="staff-sidebar">
      <div className="px-7 py-8"><Brand light /></div>
      <div className="mx-4 rounded-xl border border-white/10 bg-white/5 p-3">
        <label className="text-[10px] font-bold uppercase tracking-wider text-teal-100/60">Workspace</label>
        <select
          value={role}
          onChange={(event) => go(event.target.value === "admin" ? "admin-dashboard" : event.target.value === "provider" ? "provider-dashboard" : "dashboard")}
          className="mt-2 w-full rounded-lg border border-white/10 bg-teal-800 px-2 py-2 text-xs font-bold text-white"
        >
          <option value="front">Front Desk / Nurse</option>
          <option value="provider">Provider</option>
          <option value="admin">System Admin</option>
        </select>
      </div>
      <nav className="mt-4 space-y-1 px-4">
        {nav.map(([target, icon, label]) => (
          <button key={target} className={`nav-item w-full ${screen === target ? "active" : ""}`} onClick={() => go(target)}>
            <Icon name={icon} /> {label}
            {target === "appointments" && <span className="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-amber-950">12</span>}
          </button>
        ))}
      </nav>
      <div className="mt-auto border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl px-3 py-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">{person[0]}</span>
          <div>
            <p className="text-sm font-bold text-white">{person[1]}</p>
            <p className="text-xs text-teal-100/60">{person[2]}</p>
          </div>
        </div>
        <button onClick={() => go("staff-login")} className="nav-item w-full"><Icon name="logout" /> Log out</button>
      </div>
    </aside>
  );
}

function StaffLayout({ screen, go, children, title, subtitle }: { screen: Screen; go: (s: Screen) => void; children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="min-h-screen bg-[#f5f7f7]">
      <Sidebar screen={screen} go={go} />
      <div className="staff-main">
        <header className="staff-header">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 lg:flex">
              <span className="text-slate-400"><Icon name="calendar" size={18} /></span>
              <span className="text-sm font-semibold text-slate-700">Tuesday, June 17, 2025</span>
            </div>
            <button className="icon-button bg-white"><Icon name="user" /></button>
          </div>
        </header>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}

function Dashboard({ go }: { go: (screen: Screen) => void }) {
  const stats = [
    ["Today's Appointments", "24", "+3 from yesterday", "calendar", "bg-teal-50 text-teal-700"],
    ["Pending Approval", "12", "Needs your attention", "clock", "bg-amber-50 text-amber-700"],
    ["Approved Today", "8", "33% of total", "check", "bg-emerald-50 text-emerald-700"],
    ["Registered Patients", "1,284", "+18 this month", "people", "bg-blue-50 text-blue-700"],
  ];
  return (
    <StaffLayout screen="dashboard" go={go} title="Good morning, Admin" subtitle="Here’s what’s happening at the center today.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, note, icon, style]) => (
          <div className="stat-card" key={label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">{label}</p>
                <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">{value}</p>
              </div>
              <span className={`flex size-11 items-center justify-center rounded-xl ${style}`}><Icon name={icon as IconName} /></span>
            </div>
            <p className="mt-4 text-xs font-medium text-slate-400">{note}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <section className="staff-card">
          <div className="flex items-center justify-between border-b border-slate-100 p-6">
            <div><h2 className="font-extrabold text-slate-900">Today’s schedule</h2><p className="mt-1 text-sm text-slate-500">Upcoming confirmed appointments</p></div>
            <button onClick={() => go("appointments")} className="text-sm font-bold text-teal-700">View all</button>
          </div>
          <div className="divide-y divide-slate-100">
            {appointments.slice(0, 4).map((item) => (
              <div className="grid grid-cols-[85px_1fr_auto] items-center gap-4 px-6 py-4" key={item[0]}>
                <div><p className="font-extrabold text-slate-900">{item[4]}</p><p className="mt-0.5 text-xs text-slate-400">Today</p></div>
                <div><p className="font-bold text-slate-800">{item[1]}</p><p className="mt-1 text-xs text-slate-500">{item[2]}</p></div>
                <StatusBadge status={item[5]} />
              </div>
            ))}
          </div>
        </section>
        <section className="staff-card p-6">
          <h2 className="font-extrabold text-slate-900">Appointment overview</h2>
          <p className="mt-1 text-sm text-slate-500">This week’s status breakdown</p>
          <div className="mt-7 flex items-center gap-7">
            <div className="donut"><div><strong>86</strong><span>Total</span></div></div>
            <div className="flex-1 space-y-3">
              {[["Approved", "42", "bg-emerald-500"], ["Pending", "24", "bg-amber-400"], ["Completed", "15", "bg-[#7b9983]"], ["Other", "5", "bg-slate-300"]].map(([label, count, color]) => (
                <div className="flex items-center text-sm" key={label}><span className={`mr-2 size-2.5 rounded-full ${color}`} /><span className="text-slate-500">{label}</span><strong className="ml-auto text-slate-800">{count}</strong></div>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-xl bg-teal-50 p-4"><p className="text-sm font-bold text-teal-900">12 appointments need review</p><button onClick={() => go("appointments")} className="mt-2 text-sm font-bold text-teal-700">Review now →</button></div>
        </section>
      </div>
    </StaffLayout>
  );
}

function Appointments({ go }: { go: (screen: Screen) => void }) {
  return (
    <StaffLayout screen="appointments" go={go} title="Appointments" subtitle="Review and manage patient appointments.">
      <section className="staff-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={19} /></span>
            <input className="field-input pl-11" placeholder="Search name or reference code" />
          </div>
          <div className="flex gap-3">
            <select className="field-input min-w-40"><option>All statuses</option><option>Pending</option><option>Approved</option><option>Rescheduled</option></select>
            <button className="primary-btn !w-auto !px-5"><Icon name="calendar" size={18} /> New appointment</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="appointment-table">
            <thead><tr><th>Reference</th><th>Patient</th><th>Service</th><th>Schedule</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
            <tbody>
              {appointments.map((item) => (
                <tr key={item[0]}>
                  <td><span className="font-bold text-teal-700">{item[0]}</span></td>
                  <td><div className="flex items-center gap-3"><span className="table-avatar">{item[1].split(" ").map((n) => n[0]).slice(0, 2).join("")}</span><div><strong>{item[1]}</strong><span>09•• ••• ••67</span></div></div></td>
                  <td>{item[2]}</td>
                  <td><strong>{item[3]}</strong><span>{item[4]}</span></td>
                  <td><StatusBadge status={item[5]} /></td>
                  <td>
                    <div className="flex justify-end gap-2">
                      {item[5] === "Pending" && <button className="action approve">Approve</button>}
                      {(item[5] === "Pending" || item[5] === "Approved") && <button className="action reschedule">Reschedule</button>}
                      {(item[5] === "Pending" || item[5] === "Approved") && <button className="action cancel">Cancel</button>}
                      {!["Pending", "Approved"].includes(item[5]) && <button className="action view">View</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
          <span>Showing 1–6 of 84 appointments</span>
          <div className="flex gap-2"><button className="action view">Previous</button><button className="action approve">1</button><button className="action view">2</button><button className="action view">Next</button></div>
        </div>
      </section>
    </StaffLayout>
  );
}

function StaffLogin({ go }: { go: (screen: Screen) => void }) {
  return (
    <div className="flex min-h-screen bg-[#f3f7f6]">
      <div className="hidden w-[42%] flex-col justify-between overflow-hidden bg-teal-800 p-14 text-white lg:flex">
        <Brand light />
        <div className="relative z-10 max-w-lg">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-teal-100">Staff access</span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight">Care coordination made clear and simple.</h1>
          <p className="mt-4 text-base leading-relaxed text-teal-50/75">Manage appointments, schedules, and patient support in one secure place.</p>
        </div>
        <p className="text-xs text-teal-100/60">Department of Health · Treatment and Rehabilitation Center</p>
      </div>
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-[460px]">
          <div className="mb-8 lg:hidden"><Brand /></div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_18px_55px_rgba(15,23,42,0.08)] md:p-10">
            <div className="mb-8">
              <p className="eyebrow">Authorized personnel only</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Staff Log In</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">Use the account provided by your System Admin.</p>
            </div>
            <div className="space-y-5">
              <Field label="Username" placeholder="Enter your username" />
              <Field label="Password" placeholder="Enter your password" type="password" />
            </div>
            <PrimaryButton className="mt-7" onClick={() => go("dashboard")} icon="arrow">Log In</PrimaryButton>
            <p className="mt-5 text-center text-xs leading-relaxed text-slate-400">Need account help? Contact your System Admin.</p>
          </div>
          <button onClick={() => go("landing")} className="mx-auto mt-6 flex items-center gap-2 text-sm font-bold text-teal-700"><Icon name="back" size={18} /> Back to home</button>
        </div>
      </div>
    </div>
  );
}

function AppointmentDrawer({ onClose }: { onClose: () => void }) {
  const [cancel, setCancel] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/25">
      <button className="flex-1 cursor-default" onClick={onClose} aria-label="Close appointment details" />
      <aside className="h-full w-full max-w-[520px] overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-7 py-5">
          <div><p className="text-xs font-bold text-teal-700">DH-250617-0842</p><h2 className="mt-1 text-xl font-extrabold text-slate-900">Appointment details</h2></div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><span className="text-xl">×</span></button>
        </div>
        <div className="space-y-5 p-7">
          <div className="flex items-center justify-between rounded-2xl bg-amber-50 p-4"><div><p className="text-xs font-semibold text-amber-700">Current status</p><p className="mt-1 font-bold text-slate-900">Waiting for review</p></div><StatusBadge status="Pending" /></div>
          <section className="detail-section">
            <h3>Patient information</h3>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Info label="Full name" value="Juan Dela Cruz" /><Info label="Contact" value="0917 123 4567" />
              <Info label="Sex" value="Male" /><Info label="Birth date" value="March 8, 1994" />
              <div className="col-span-2"><Info label="Address" value="123 Mabini St., Brgy. San Isidro, Quezon City" /></div>
            </div>
          </section>
          <section className="detail-section">
            <h3>Appointment</h3>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Info label="Service" value="General Consultation" /><Info label="Doctor" value="Dr. Maria Santos" />
              <Info label="Date" value="June 17, 2025" /><Info label="Time" value="9:30 AM" />
              <div className="col-span-2"><Info label="Patient notes" value="First consultation. Patient requested morning schedule." /></div>
            </div>
          </section>
          <section className="detail-section">
            <h3>Status history</h3>
            <div className="mt-4 border-l-2 border-teal-100 pl-5">
              <p className="text-sm font-bold text-slate-800">Appointment submitted</p><p className="mt-1 text-xs text-slate-400">June 12, 2025 · 2:14 PM · Online booking</p>
            </div>
          </section>
          {cancel && (
            <label className="field-label rounded-xl border border-red-200 bg-red-50 p-4">
              Cancellation reason <span className="text-red-600">*</span>
              <textarea className="field-input min-h-20 resize-none" placeholder="Enter the reason for cancellation" required />
              <button className="mt-3 w-full rounded-xl bg-red-700 px-4 py-3 text-sm font-bold text-white">Confirm cancellation</button>
            </label>
          )}
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Appointment actions</p>
            <div className="grid grid-cols-2 gap-2">
              <button className="action approve !min-h-11 !text-sm"><Icon name="check" size={17} /> Approve</button>
              <button className="action reschedule !min-h-11 !text-sm"><Icon name="calendar" size={17} /> Reschedule</button>
              <button className="action view !min-h-11 !text-sm"><Icon name="check" size={17} /> Mark Completed</button>
              <button className="action view !min-h-11 !text-sm">Mark No-show</button>
            </div>
            <button onClick={() => setCancel(true)} className="action cancel mt-2 !min-h-11 w-full !text-sm">Cancel appointment</button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><p className="text-xs font-medium text-slate-400">{label}</p><p className="mt-1 text-sm font-semibold leading-relaxed text-slate-800">{value}</p></div>;
}

const weekDays = ["Mon 16", "Tue 17", "Wed 18", "Thu 19", "Fri 20"];
const doctors = ["Dr. Maria Santos", "Dr. Jose Ramirez", "Dr. Ana Villanueva"];

function CalendarScreen({ go }: { go: (screen: Screen) => void }) {
  const [detail, setDetail] = useState(true);
  const blocks = [
    ["9:00", "Juan Dela Cruz", "Pending", "col-start-3", "row-start-2"],
    ["10:00", "Liza Mendoza", "Approved", "col-start-2", "row-start-3"],
    ["11:00", "Mark Reyes", "Rescheduled", "col-start-4", "row-start-4"],
    ["1:00", "Rosa Garcia", "Completed", "col-start-5", "row-start-6"],
    ["2:00", "Nina Castro", "Approved", "col-start-6", "row-start-7"],
  ];
  return (
    <StaffLayout screen="calendar" go={go} title="Calendar" subtitle="View and manage all doctor schedules.">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2"><button className="action view">Today</button><button className="icon-button small"><Icon name="back" size={17} /></button><button className="icon-button small"><Icon name="chevron" size={17} /></button><h2 className="ml-2 font-extrabold text-slate-900">June 16–20, 2025</h2></div>
        <button className="primary-btn !w-auto !px-5"><Icon name="people" size={18} /> Book for Walk-in / Phone Patient</button>
      </div>
      <div className="mb-4 flex flex-wrap gap-4 text-xs">{["Pending", "Approved", "Rescheduled", "Completed"].map((status) => <StatusBadge key={status} status={status} />)}</div>
      <section className="staff-card overflow-auto">
        <div className="schedule-grid min-w-[980px]">
          <div className="schedule-corner">Time</div>
          {weekDays.map((day) => <div className={`schedule-day ${day.includes("17") ? "active" : ""}`} key={day}>{day}</div>)}
          {["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"].map((time, index) => (
            <div key={time} className="contents"><div className="schedule-time" style={{ gridRow: index + 2 }}>{time}</div>{weekDays.map((day) => <div key={day} className="schedule-cell" style={{ gridRow: index + 2 }} />)}</div>
          ))}
          {blocks.map(([time, name, status, col, row]) => <button onClick={() => setDetail(true)} key={name} className={`appointment-block ${status.toLowerCase()} ${col} ${row}`}><strong>{time} · {name}</strong><span>{doctors[blocks.findIndex((b) => b[1] === name) % 3]}</span><StatusBadge status={status} /></button>)}
        </div>
      </section>
      {detail && <AppointmentDrawer onClose={() => setDetail(false)} />}
    </StaffLayout>
  );
}

function Availability({ go }: { go: (screen: Screen) => void }) {
  return (
    <StaffLayout screen="availability" go={go} title="Doctor Availability" subtitle="Set working hours and planned time off.">
      <div className="mb-5 flex items-center justify-between"><div className="flex items-center gap-2"><button className="icon-button small"><Icon name="back" size={17} /></button><h2 className="ml-2 font-extrabold">June 16–20, 2025</h2><button className="icon-button small"><Icon name="chevron" size={17} /></button></div><button className="primary-btn !w-auto !px-5"><Icon name="calendar" size={18} /> Add time off</button></div>
      <section className="staff-card overflow-x-auto">
        <table className="availability-table">
          <thead><tr><th>Doctor</th>{weekDays.map((day) => <th key={day}>{day}</th>)}</tr></thead>
          <tbody>{doctors.map((doctor, doctorIndex) => <tr key={doctor}><td><div className="flex items-center gap-3"><span className="table-avatar">{doctor.split(" ").slice(1).map((n) => n[0]).join("").slice(0,2)}</span><div><strong>{doctor}</strong><span>{doctorIndex === 0 ? "General Medicine" : doctorIndex === 1 ? "Rehabilitation" : "Counseling"}</span></div></div></td>{weekDays.map((day, dayIndex) => <td key={day}>{doctorIndex === 1 && dayIndex === 2 ? <div className="time-off">Time off<span>All day</span></div> : dayIndex === 4 && doctorIndex === 2 ? <div className="time-off">Time off<span>1:00–5:00 PM</span></div> : <div className="working-hours">Available<span>8:00 AM–5:00 PM</span></div>}</td>)}</tr>)}</tbody>
        </table>
      </section>
      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-800"><strong>Clinic hours:</strong> Monday to Friday, 8:00 AM–5:00 PM. Lunch break is 12:00–1:00 PM.</div>
    </StaffLayout>
  );
}

function Patients({ go }: { go: (screen: Screen) => void }) {
  const [selected, setSelected] = useState("Juan Dela Cruz");
  const patients = [["Juan Dela Cruz", "0917 123 4567", "3 visits"], ["Liza Mendoza", "0918 555 0182", "6 visits"], ["Mark Reyes", "0920 331 7841", "2 visits"], ["Rosa Garcia", "0916 224 9003", "8 visits"]];
  return (
    <StaffLayout screen="patients" go={go} title="Patient Records" subtitle="Find patient information and appointment history.">
      <div className="grid gap-5 xl:grid-cols-[380px_1fr]">
        <section className="staff-card overflow-hidden">
          <div className="border-b border-slate-100 p-4"><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={18} /></span><input className="field-input !mt-0 pl-10" placeholder="Search patient name or phone" /></div></div>
          <div className="divide-y divide-slate-100">{patients.map(([name, phone, visits]) => <button key={name} onClick={() => setSelected(name)} className={`flex w-full items-center gap-3 p-4 text-left ${selected === name ? "bg-teal-50" : "hover:bg-slate-50"}`}><span className="table-avatar">{name.split(" ").map((n) => n[0]).slice(0,2).join("")}</span><div><p className="text-sm font-bold text-slate-800">{name}</p><p className="mt-1 text-xs text-slate-500">{phone} · {visits}</p></div><span className="ml-auto text-slate-400"><Icon name="chevron" size={17} /></span></button>)}</div>
        </section>
        <section className="staff-card">
          <div className="flex items-center gap-4 border-b border-slate-100 p-6"><span className="flex size-16 items-center justify-center rounded-2xl bg-teal-100 text-lg font-extrabold text-teal-700">{selected.split(" ").map((n) => n[0]).slice(0,2).join("")}</span><div><h2 className="text-xl font-extrabold text-slate-900">{selected}</h2><p className="mt-1 text-sm text-slate-500">Patient since January 2024</p></div><button className="action view ml-auto">Edit information</button></div>
          <div className="grid grid-cols-2 gap-5 border-b border-slate-100 p-6 md:grid-cols-4"><Info label="Contact" value="0917 123 4567" /><Info label="Sex" value="Male" /><Info label="Birth date" value="March 8, 1994" /><Info label="Address" value="Quezon City" /></div>
          <div className="p-6"><h3 className="font-extrabold text-slate-900">Appointment history</h3><div className="mt-4 overflow-x-auto"><table className="appointment-table !min-w-[650px]"><thead><tr><th>Date</th><th>Service</th><th>Doctor</th><th>Status</th></tr></thead><tbody>{[["Jun 17, 2025", "General Consultation", "Dr. Maria Santos", "Pending"], ["Mar 4, 2025", "Medical Assessment", "Dr. Jose Ramirez", "Completed"], ["Jan 12, 2024", "General Consultation", "Dr. Maria Santos", "Completed"]].map((row) => <tr key={row[0]}>{row.slice(0,3).map((cell) => <td key={cell}>{cell}</td>)}<td><StatusBadge status={row[3]} /></td></tr>)}</tbody></table></div></div>
        </section>
      </div>
    </StaffLayout>
  );
}

function Helpline({ go }: { go: (screen: Screen) => void }) {
  const [selected, setSelected] = useState(0);
  const messages = [["Anonymous", "Question about treatment eligibility", "10:42 AM", "I would like to know if I can book an assessment without a referral."], ["Carlo D.", "Rescheduling my appointment", "Yesterday", "I cannot attend my Friday appointment. Can I move it to next week?"], ["Anonymous", "Family support services", "Jun 15", "Do you offer counseling for family members?"]];
  return (
    <StaffLayout screen="helpline" go={go} title="Helpline Inbox" subtitle="Read and reply to Contact Us messages.">
      <div className="grid min-h-[680px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:grid-cols-[390px_1fr]">
        <section className="border-r border-slate-200">
          <div className="border-b border-slate-100 p-4"><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={18} /></span><input className="field-input !mt-0 pl-10" placeholder="Search messages" /></div></div>
          {messages.map(([sender, subject, date], index) => <button onClick={() => setSelected(index)} key={subject} className={`w-full border-b border-slate-100 p-5 text-left ${selected === index ? "border-l-4 border-l-teal-600 bg-teal-50" : ""}`}><div className="flex items-center justify-between"><strong className="text-sm text-slate-900">{sender}</strong><span className="text-xs text-slate-400">{date}</span></div><p className="mt-2 text-sm font-semibold text-slate-700">{subject}</p><p className="mt-1 truncate text-xs text-slate-500">{messages[index][3]}</p></button>)}
        </section>
        <section className="flex flex-col">
          <div className="border-b border-slate-100 p-6"><div className="flex items-center gap-3"><span className="table-avatar">{messages[selected][0] === "Anonymous" ? "A" : "CD"}</span><div><h2 className="font-extrabold text-slate-900">{messages[selected][1]}</h2><p className="mt-1 text-xs text-slate-500">From: <strong>{messages[selected][0]}</strong> · {messages[selected][2]}</p></div></div></div>
          <div className="flex-1 p-8"><div className="max-w-2xl rounded-2xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-700">{messages[selected][3]}</div></div>
          <div className="border-t border-slate-200 p-6"><label className="field-label">Reply<textarea className="field-input min-h-28 resize-none" placeholder="Type a clear and helpful reply..." /></label><div className="mt-3 flex items-center justify-between"><p className="text-xs text-slate-400">{messages[selected][0] === "Anonymous" ? "Reply will be sent to the email provided." : "Reply will be sent by email."}</p><button className="primary-btn !w-auto !px-7">Send reply <Icon name="arrow" size={18} /></button></div></div>
        </section>
      </div>
    </StaffLayout>
  );
}

function ProviderDashboard({ go }: { go: (screen: Screen) => void }) {
  const mine = appointments.slice(0,4);
  return (
    <StaffLayout screen="provider-dashboard" go={go} title="Good morning, Dr. Santos" subtitle="Your schedule for Tuesday, June 17.">
      <div className="grid gap-4 sm:grid-cols-3"><div className="stat-card"><p className="text-sm font-semibold text-slate-500">My appointments today</p><p className="mt-3 text-3xl font-extrabold">8</p></div><div className="stat-card"><p className="text-sm font-semibold text-slate-500">Next appointment</p><p className="mt-3 text-xl font-extrabold">9:30 AM</p><p className="mt-2 text-xs text-slate-400">Juan Dela Cruz</p></div><div className="stat-card"><p className="text-sm font-semibold text-slate-500">Completed today</p><p className="mt-3 text-3xl font-extrabold">2</p></div></div>
      <section className="staff-card mt-6"><div className="flex items-center justify-between border-b border-slate-100 p-6"><div><h2 className="font-extrabold">My appointments today</h2><p className="mt-1 text-sm text-slate-500">Only appointments assigned to you</p></div><button onClick={() => go("provider-appointments")} className="text-sm font-bold text-teal-700">View all</button></div><div className="divide-y divide-slate-100">{mine.map((item) => <div key={item[0]} className="grid grid-cols-[90px_1fr_auto_auto] items-center gap-5 px-6 py-4"><strong>{item[4]}</strong><div><p className="font-bold">{item[1]}</p><p className="text-xs text-slate-500">{item[2]}</p></div><StatusBadge status={item[5]} /><button className="action view">View details</button></div>)}</div></section>
    </StaffLayout>
  );
}

function ProviderAppointments({ go }: { go: (screen: Screen) => void }) {
  return <StaffLayout screen="provider-appointments" go={go} title="My Appointments" subtitle="Appointments assigned to Dr. Maria Santos."><section className="staff-card overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 p-5"><div className="relative w-80"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={18} /></span><input className="field-input !mt-0 pl-10" placeholder="Search my appointments" /></div><select className="field-input !mt-0 !w-44"><option>Today</option><option>This week</option><option>All dates</option></select></div><div className="overflow-x-auto"><table className="appointment-table"><thead><tr><th>Time</th><th>Patient</th><th>Service</th><th>Reference</th><th>Status</th><th>Action</th></tr></thead><tbody>{appointments.slice(0,5).map((item) => <tr key={item[0]}><td><strong>{item[4]}</strong></td><td><strong>{item[1]}</strong><span>09•• ••• ••67</span></td><td>{item[2]}</td><td>{item[0]}</td><td><StatusBadge status={item[5]} /></td><td><button className="action view">View details</button></td></tr>)}</tbody></table></div></section></StaffLayout>;
}

function ProviderCalendar({ go }: { go: (screen: Screen) => void }) {
  return <StaffLayout screen="provider-calendar" go={go} title="My Calendar" subtitle="Your weekly clinic schedule."><div className="mb-5 flex items-center gap-3"><button className="action view">Today</button><button className="icon-button small"><Icon name="back" size={17} /></button><h2 className="font-extrabold">June 16–20, 2025</h2><button className="icon-button small"><Icon name="chevron" size={17} /></button></div><section className="staff-card overflow-auto"><div className="schedule-grid min-w-[900px]"><div className="schedule-corner">Time</div>{weekDays.map((d) => <div className="schedule-day" key={d}>{d}</div>)}{["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM"].map((t,i) => <div className="contents" key={t}><div className="schedule-time" style={{gridRow:i+2}}>{t}</div>{weekDays.map(d => <div className="schedule-cell" style={{gridRow:i+2}} key={d} />)}</div>)}{[["9:30 · Juan Dela Cruz","col-start-3","row-start-3"],["10:30 · Liza Mendoza","col-start-2","row-start-4"],["1:00 · Mark Reyes","col-start-5","row-start-6"]].map(([n,c,r]) => <button className={`appointment-block approved ${c} ${r}`} key={n}><strong>{n}</strong><span>General Consultation</span><StatusBadge status="Approved" /></button>)}</div></section></StaffLayout>;
}

function AdminDashboard({ go }: { go: (screen: Screen) => void }) {
  return <StaffLayout screen="admin-dashboard" go={go} title="System Dashboard" subtitle="System usage overview with no patient information."><div className="grid gap-5 md:grid-cols-3">{[["Total appointments","8,426","calendar","Since launch"],["Active staff","34","people","3 roles"],["Active services","18","document","Across 5 categories"]].map(([label,value,icon,note]) => <div className="stat-card p-6" key={label}><span className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><Icon name={icon as IconName} /></span><p className="mt-5 text-sm font-semibold text-slate-500">{label}</p><p className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">{value}</p><p className="mt-3 text-xs text-slate-400">{note}</p></div>)}</div><div className="mt-6 grid gap-6 lg:grid-cols-2"><section className="staff-card p-6"><h2 className="font-extrabold">Appointments by month</h2><div className="mt-8 flex h-64 items-end gap-5">{[55,68,62,80,75,92].map((h,i) => <div className="flex flex-1 flex-col items-center gap-2" key={i}><div className="w-full rounded-t-lg bg-teal-600/80" style={{height:`${h}%`}}/><span className="text-xs text-slate-400">{["Jan","Feb","Mar","Apr","May","Jun"][i]}</span></div>)}</div></section><section className="staff-card p-6"><h2 className="font-extrabold">System summary</h2><div className="mt-5 space-y-4">{[["Appointments this month","1,248"],["Online bookings","72%"],["Staff-created bookings","28%"],["System uptime","99.9%"]].map(([a,b]) => <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4" key={a}><span className="text-sm text-slate-600">{a}</span><strong>{b}</strong></div>)}</div></section></div></StaffLayout>;
}

function StaffAccounts({ go }: { go: (screen: Screen) => void }) {
  const staff = [["Alex Reyes","alex.reyes","System Admin",true],["Ana Molina","ana.molina","Front Desk/Nurse",true],["Dr. Maria Santos","maria.santos","Provider",true],["Dr. Jose Ramirez","jose.ramirez","Provider",true],["Lina Cruz","lina.cruz","Front Desk/Nurse",false]];
  return <StaffLayout screen="staff-accounts" go={go} title="Staff Accounts" subtitle="Manage access for authorized center personnel."><div className="mb-5 flex justify-end"><button className="primary-btn !w-auto !px-6"><Icon name="people" size={18} /> Add Staff</button></div><section className="staff-card overflow-hidden"><div className="border-b border-slate-100 p-5"><div className="relative max-w-sm"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={18}/></span><input className="field-input !mt-0 pl-10" placeholder="Search staff accounts" /></div></div><div className="overflow-x-auto"><table className="appointment-table"><thead><tr><th>Name</th><th>Username</th><th>Role</th><th>Active</th><th className="text-right">Actions</th></tr></thead><tbody>{staff.map(([name,user,role,active]) => <tr key={name as string}><td><strong>{name as string}</strong></td><td>{user as string}</td><td><span className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">{role as string}</span></td><td><button className={`toggle ${active ? "on" : ""}`} aria-label={`Toggle ${name}`}><span /></button></td><td><div className="flex justify-end gap-2"><button className="action view">Edit Role</button><button className="action reschedule">Reset Password</button></div></td></tr>)}</tbody></table></div></section></StaffLayout>;
}

function ServicesSettings({ go }: { go: (screen: Screen) => void }) {
  const [tab, setTab] = useState("Services");
  return <StaffLayout screen="services-settings" go={go} title="Services & Settings" subtitle="Manage bookable services and public help content."><div className="mb-5 flex gap-2 border-b border-slate-200">{["Services","Clinic Hours","Booking Rules","Quick Help FAQ"].map(t => <button key={t} onClick={() => setTab(t)} className={`settings-tab ${tab===t?"active":""}`}>{t}</button>)}</div>{tab==="Services" ? <div className="grid gap-5 xl:grid-cols-3">{["Medical Services","Treatment & Rehabilitation","Aftercare Services"].map((category,i) => <section className="staff-card overflow-hidden" key={category}><div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h2 className="font-extrabold">{category}</h2><p className="mt-1 text-xs text-slate-400">{i+2} services</p></div><button className="action view">Edit</button></div><div className="divide-y divide-slate-100">{serviceCategories[i].services.map((s,j) => <div className="flex items-center gap-3 p-4" key={s}><div><p className="text-sm font-bold">{s}</p><p className="mt-1 text-xs text-slate-400">{j===0?"45 minutes":"60 minutes"}</p></div><button className="toggle on ml-auto"><span /></button><button className="action view">Edit</button></div>)}</div><button className="m-4 w-[calc(100%-2rem)] rounded-xl border border-dashed border-teal-300 p-3 text-sm font-bold text-teal-700">+ Add service</button></section>)}</div> : <section className="staff-card max-w-3xl p-6"><h2 className="text-lg font-extrabold">{tab}</h2><p className="mt-1 text-sm text-slate-500">{tab==="Clinic Hours"?"Set the center's regular opening and closing times.":tab==="Booking Rules"?"Control how far ahead patients can book or cancel.":"Manage answers shown in Quick Help."}</p><div className="mt-6 space-y-4">{tab==="Clinic Hours"?weekDays.map(d=><div className="grid grid-cols-[110px_1fr_1fr_auto] items-end gap-3" key={d}><strong className="pb-3 text-sm">{d.split(" ")[0]}</strong><Field label="Opens" placeholder="8:00 AM"/><Field label="Closes" placeholder="5:00 PM"/><button className="toggle on mb-3"><span/></button></div>):tab==="Booking Rules"?<><Field label="Patients may book up to" placeholder="30 days ahead"/><Field label="Minimum cancellation notice" placeholder="24 hours"/><label className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 text-sm font-semibold"><input type="checkbox" defaultChecked className="size-4 accent-teal-700"/> Allow same-day walk-in bookings</label></>:["How do I book an appointment?","What should I bring?","Can I reschedule?"].map(q=><div className="flex items-center rounded-xl border border-slate-200 p-4" key={q}><strong className="text-sm">{q}</strong><button className="action view ml-auto">Edit</button></div>)}</div><button className="primary-btn mt-6 !w-auto !px-7">Save changes</button></section>}</StaffLayout>;
}

function AuditTrail({ go }: { go: (screen: Screen) => void }) {
  const logs=[["Jun 17, 2025 · 10:42 AM","Ana Molina","Approved appointment","DH-250617-0842"],["Jun 17, 2025 · 10:16 AM","Alex Reyes","Updated staff role","Staff: Lina Cruz"],["Jun 17, 2025 · 9:54 AM","Dr. Maria Santos","Marked appointment completed","DH-250616-0818"],["Jun 17, 2025 · 9:21 AM","Ana Molina","Rescheduled appointment","DH-250616-0821"],["Jun 16, 2025 · 4:48 PM","Alex Reyes","Updated booking rules","System settings"]];
  return <StaffLayout screen="audit-trail" go={go} title="Audit Trail" subtitle="Read-only record of important system activity."><section className="staff-card overflow-hidden"><div className="grid gap-3 border-b border-slate-100 p-5 md:grid-cols-4"><select className="field-input !mt-0"><option>All users</option><option>Ana Molina</option><option>Alex Reyes</option></select><select className="field-input !mt-0"><option>All actions</option><option>Approved appointment</option><option>Updated settings</option></select><input type="date" className="field-input !mt-0"/><button className="secondary-btn !min-h-12">Clear filters</button></div><div className="overflow-x-auto"><table className="appointment-table"><thead><tr><th>Date & Time</th><th>User</th><th>Action</th><th>Record</th></tr></thead><tbody>{logs.map(row=><tr key={row[0]}>{row.map((cell,i)=><td key={cell}>{i===1?<strong>{cell}</strong>:i===3?<span className="font-bold text-teal-700">{cell}</span>:cell}</td>)}</tr>)}</tbody></table></div><div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-400">Audit records cannot be edited or deleted.</div></section></StaffLayout>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");

  if (screen === "booking") return <Booking onBack={() => setScreen("landing")} onReview={() => setScreen("review")} />;
  if (screen === "review") return <Review onBack={() => setScreen("booking")} onSubmit={() => setScreen("success")} />;
  if (screen === "success") return <Success onHome={() => setScreen("landing")} />;
  if (screen === "status") return <CheckStatus onBack={() => setScreen("landing")} />;
  if (screen === "staff-login") return <StaffLogin go={setScreen} />;
  if (screen === "dashboard") return <Dashboard go={setScreen} />;
  if (screen === "appointments") return <Appointments go={setScreen} />;
  if (screen === "calendar") return <CalendarScreen go={setScreen} />;
  if (screen === "availability") return <Availability go={setScreen} />;
  if (screen === "patients") return <Patients go={setScreen} />;
  if (screen === "helpline") return <Helpline go={setScreen} />;
  if (screen === "provider-dashboard") return <ProviderDashboard go={setScreen} />;
  if (screen === "provider-appointments") return <ProviderAppointments go={setScreen} />;
  if (screen === "provider-calendar") return <ProviderCalendar go={setScreen} />;
  if (screen === "admin-dashboard") return <AdminDashboard go={setScreen} />;
  if (screen === "staff-accounts") return <StaffAccounts go={setScreen} />;
  if (screen === "services-settings") return <ServicesSettings go={setScreen} />;
  if (screen === "audit-trail") return <AuditTrail go={setScreen} />;
  return <Landing go={setScreen} />;
}
