import {
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronRight,
  CreditCard,
  FileText,
  GraduationCap,
  Languages,
  Library,
  Menu,
  Moon,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "./components/Button";
import { DataTable } from "./components/DataTable";
import { FormField } from "./components/FormField";
import { MetricCard } from "./components/MetricCard";
import { Modal } from "./components/Modal";
import { Toast } from "./components/Toast";
import { applications, audit, chartData, metrics, modules, students } from "./data/mock";
import { messages } from "./i18n/messages";
import { useLocalStorage } from "./lib/useLocalStorage";
import type { Locale } from "./types";

const navItems = [
  { key: "dashboard", icon: Building2 },
  { key: "admissions", icon: FileText },
  { key: "students", icon: Users },
  { key: "academics", icon: GraduationCap },
  { key: "finance", icon: CreditCard },
  { key: "communication", icon: Send },
  { key: "analytics", icon: Sparkles },
  { key: "settings", icon: Settings }
] as const;

export function App() {
  const [locale, setLocale] = useLocalStorage<Locale>("manaaral-locale", "en");
  const [darkMode, setDarkMode] = useLocalStorage("manaaral-dark", false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [toast, setToast] = useState("");
  const t = messages[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode, dir, locale]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const applicationColumns = useMemo(
    () => [
      { key: "no", label: "Application" },
      { key: "name", label: "Student" },
      { key: "program", label: "Program" },
      { key: "status", label: "Status" },
      { key: "date", label: "Date" }
    ] satisfies Array<{ key: keyof (typeof applications)[number]; label: string }>,
    []
  );

  const studentColumns = useMemo(
    () => [
      { key: "id", label: "Student ID" },
      { key: "name", label: "Name" },
      { key: "className", label: "Class" },
      { key: "attendance", label: "Attendance" },
      { key: "hifz", label: "Hifz" },
      { key: "balance", label: "Balance" }
    ] satisfies Array<{ key: keyof (typeof students)[number]; label: string }>,
    []
  );

  return (
    <main className="min-h-screen bg-[#f6faf7] text-ink dark:bg-night dark:text-white" dir={dir}>
      <LandingHeader
        t={t}
        locale={locale}
        setLocale={setLocale}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onApply={() => setModalOpen(true)}
      />
      <section className="border-b border-black/10 bg-white dark:border-white/10 dark:bg-night">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-6">
          <div className="flex min-h-[430px] flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-palm/20 bg-palm/10 px-3 py-2 text-sm font-bold text-palm dark:border-emerald-300/20 dark:bg-emerald-300/10 dark:text-emerald-100">
              <ShieldCheck size={17} />
              {t.portal}
            </div>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-normal text-ink dark:text-white md:text-6xl">
              {t.brand}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/70 dark:text-white/70">{t.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={() => setModalOpen(true)}>{t.apply}</Button>
              <Button variant="secondary">{t.studentLogin}</Button>
              <Button variant="secondary">{t.parentLogin}</Button>
              <Button variant="secondary">{t.staffLogin}</Button>
            </div>
          </div>
          <div className="grid content-end gap-4">
            <div className="surface rounded-lg p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-palm dark:text-emerald-200">Today</p>
                  <h2 className="mt-1 text-xl font-bold">Prayer and academic rhythm</h2>
                </div>
                <CalendarDays className="text-saffron" />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["Fajr 5:03", "Dhuhr 12:42", "Asr 4:07", "Maghrib 6:51"].map((item) => (
                  <div key={item} className="rounded-md bg-mist p-3 text-center text-sm font-bold dark:bg-white/10">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InfoTile icon={<BookOpen />} title="Ramadan timetable" value="30-day plan" />
              <InfoTile icon={<Library />} title="E-library" value="1,280 resources" />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 lg:grid-cols-[260px_1fr] lg:px-6">
        <aside className="hidden lg:block">
          <Sidebar t={t} />
        </aside>
        <div className="lg:hidden">
          <Button variant="secondary" icon={<Menu size={18} />} onClick={() => setMobileOpen(true)}>
            Menu
          </Button>
        </div>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 p-4 lg:hidden">
            <div className="surface h-full max-w-sm rounded-lg p-4">
              <div className="mb-4 flex justify-end">
                <Button variant="ghost" icon={<X size={18} />} aria-label="Close menu" onClick={() => setMobileOpen(false)} />
              </div>
              <Sidebar t={t} />
            </div>
          </div>
        )}

        <section className="grid gap-6">
          <Topbar t={t} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>

          <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
            <section className="surface rounded-lg p-5">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-palm dark:text-emerald-200">{t.analytics}</p>
                  <h2 className="text-xl font-bold">Revenue, attendance, and admissions</h2>
                </div>
                <Button variant="secondary" icon={<FileText size={18} />}>
                  Export
                </Button>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="revenue" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor="#1f6f55" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#1f6f55" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,111,85,0.15)" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#1f6f55" fill="url(#revenue)" strokeWidth={3} />
                    <Area type="monotone" dataKey="attendance" stroke="#c98b2b" fill="transparent" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="surface rounded-lg p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold">Recent activity</h2>
                <Bell size={20} className="text-saffron" />
              </div>
              <div className="grid gap-3">
                {audit.map((item) => (
                  <div key={item} className="rounded-md border border-black/10 p-3 text-sm text-ink/75 dark:border-white/10 dark:text-white/75">
                    {item}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="grid gap-5 xl:grid-cols-2">
            <Panel title={t.admissions} action="Bulk workflow">
              <DataTable columns={applicationColumns} rows={applications} />
            </Panel>
            <Panel title={t.students} action="Profile requests">
              <DataTable columns={studentColumns} rows={students} />
            </Panel>
          </section>

          <section className="surface rounded-lg p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-palm dark:text-emerald-200">Scalable modules</p>
                <h2 className="text-xl font-bold">Operations covered end to end</h2>
              </div>
              <Button onClick={() => setToast("Module settings saved")} variant="secondary" icon={<Settings size={18} />}>
                Configure
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <div key={module} className="flex items-center justify-between gap-3 rounded-lg border border-black/10 p-4 dark:border-white/10">
                  <span className="font-semibold">{module}</span>
                  <ChevronRight size={18} className={locale === "ar" ? "rotate-180" : ""} />
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>

      <Modal open={modalOpen} title="New admission application" onClose={() => setModalOpen(false)}>
        <div className="grid gap-4">
          <FormField label="Student full name" placeholder="Aminah Ibrahim" />
          <FormField label="Guardian email" placeholder="guardian@example.com" type="email" />
          <FormField label="Program" placeholder="Hifz Intensive" />
          <Button
            onClick={() => {
              setModalOpen(false);
              setToast("Application draft created");
            }}
          >
            Submit application
          </Button>
        </div>
      </Modal>
      {toast && <Toast message={toast} />}
    </main>
  );
}

function LandingHeader({
  t,
  locale,
  setLocale,
  darkMode,
  setDarkMode,
  onApply
}: {
  t: Record<string, string>;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  onApply: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-night/95">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-md bg-palm text-lg font-extrabold text-white">م</div>
          <div>
            <div className="text-sm font-extrabold">{t.brand}</div>
            <div className="text-xs text-ink/60 dark:text-white/60">Arabic + Islamic School ERP</div>
          </div>
        </div>
        <nav className="hidden items-center gap-2 md:flex">
          {["About", "Programs", "Teachers", "News", "Gallery", "FAQ", "Donate"].map((item) => (
            <Button key={item} variant="ghost">
              {item}
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={<Languages size={18} />} onClick={() => setLocale(locale === "en" ? "ar" : "en")}>
            {t.language}
          </Button>
          <Button variant="ghost" aria-label={t.dark} icon={darkMode ? <Sun size={18} /> : <Moon size={18} />} onClick={() => setDarkMode(!darkMode)} />
          <Button className="hidden sm:inline-flex" onClick={onApply}>
            {t.apply}
          </Button>
        </div>
      </div>
    </header>
  );
}

function Sidebar({ t }: { t: Record<string, string> }) {
  return (
    <nav className="surface sticky top-24 grid gap-1 rounded-lg p-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.key}
            className="focus-ring flex min-h-11 items-center gap-3 rounded-md px-3 text-left text-sm font-bold text-ink/75 transition hover:bg-mist dark:text-white/75 dark:hover:bg-white/10"
          >
            <Icon size={18} />
            {t[item.key]}
          </button>
        );
      })}
    </nav>
  );
}

function Topbar({ t }: { t: Record<string, string> }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-sm font-bold text-palm dark:text-emerald-200">{t.dashboard}</p>
        <h2 className="text-2xl font-extrabold">Super admin command center</h2>
      </div>
      <label className="focus-within:ring-palm flex min-h-11 w-full max-w-md items-center gap-2 rounded-md border border-black/10 bg-white px-3 dark:border-white/10 dark:bg-white/10 sm:w-80">
        <Search size={18} className="text-ink/45 dark:text-white/45" />
        <input className="w-full bg-transparent text-sm outline-none placeholder:text-ink/45 dark:placeholder:text-white/45" placeholder={t.search} />
      </label>
    </div>
  );
}

function InfoTile({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <div className="surface rounded-lg p-4">
      <div className="text-palm dark:text-emerald-200">{icon}</div>
      <div className="mt-4 text-sm text-ink/60 dark:text-white/60">{title}</div>
      <div className="font-bold">{value}</div>
    </div>
  );
}

function Panel({ title, action, children }: { title: string; action: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{title}</h2>
        <Button variant="secondary">{action}</Button>
      </div>
      {children}
    </section>
  );
}
