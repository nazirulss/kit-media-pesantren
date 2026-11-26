import {
  Presentation,
  Sparkles,
  Layers,
  CheckSquare,
  BarChart3,
  LogIn,
  LogOut,
  UserCheck,
} from 'lucide-react';

export const BASE_NAV_TABS = [
  {
    id: 'presentation',
    label: 'Presentasi (7 Slide)',
    shortLabel: 'Presentasi',
    icon: Presentation,
  },
  {
    id: 'prompt-studio',
    label: 'AI Prompt Studio',
    shortLabel: 'AI Studio',
    icon: Sparkles,
  },
  {
    id: 'content-pillars',
    label: '4 Pilar Konten',
    shortLabel: '4 Pilar',
    icon: Layers,
  },
  {
    id: 'rtl-tracker',
    label: 'Tantangan Pekan Ini (RTL)',
    shortLabel: 'RTL',
    icon: CheckSquare,
  },
];

const ADMIN_TAB = {
  id: 'admin-dashboard',
  label: 'Pantau RTL (Admin)',
  shortLabel: 'Pantau',
  icon: BarChart3,
};

function PesantrenEmblem() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#1B6B44" />
      <path
        d="M20 7L22.2 10.6L26.2 10.1L24.5 13.7L27.5 16.4L23.5 17.5L23.2 21.5L20 19.2L16.8 21.5L16.5 17.5L12.5 16.4L15.5 13.7L13.8 10.1L17.8 10.6L20 7Z"
        fill="#D4A017"
        fillOpacity="0.92"
      />
      <path
        d="M10 24.5C13.2 23.2 16.7 23.4 20 25.2C23.3 23.4 26.8 23.2 30 24.5V31.5C26.8 30.2 23.3 30.4 20 32.2C16.7 30.4 13.2 30.2 10 31.5V24.5Z"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M20 25.2V32.2" stroke="#D4A017" strokeWidth="1.6" />
    </svg>
  );
}

export default function Navbar({
  activeTab,
  onTabChange,
  user,
  onOpenAuth,
  onLogout,
}) {
  const tabs =
    user?.role === 'admin' ? [...BASE_NAV_TABS, ADMIN_TAB] : BASE_NAV_TABS;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/90">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3 py-3">
            {/* Brand Identity */}
            <div className="flex items-center gap-3">
              <PesantrenEmblem />
              <div>
                <h1 className="text-sm font-bold tracking-tight text-ink sm:text-base">
                  Kit Media Pesantren
                </h1>
                <p className="text-[11px] font-semibold tracking-wide text-primary">
                  RMI PCNU Demak
                </p>
              </div>
            </div>

            {/* Desktop Navigation Tabs */}
            <nav
              aria-label="Navigasi Utama"
              className="hidden items-center gap-1 lg:flex"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onTabChange(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive
                          ? 'text-secondary'
                          : 'text-slate-400 group-hover:text-primary'
                      }`}
                    />
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Account Button */}
            <div className="flex items-center gap-2">
              {user ? (
                <div className="flex items-center gap-2">
                  <div className="hidden items-center gap-1.5 rounded-lg border border-primary/20 bg-primary-light/60 px-2.5 py-1.5 text-xs font-semibold text-primary sm:inline-flex">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span className="max-w-[140px] truncate">
                      {user.nama_pesantren}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    title="Keluar Akun"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-surface px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Keluar</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary-light/60 px-3 py-1.5 text-xs font-bold text-primary transition hover:bg-primary hover:text-white"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Masuk / Daftar</span>
                </button>
              )}
            </div>
          </div>

          {/* Tablet Horizontal Nav (md to lg) */}
          <nav
            aria-label="Navigasi Tablet"
            className="hidden items-center gap-1 overflow-x-auto border-t border-slate-100 py-2 md:flex lg:hidden"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Navigasi Mobile"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/90 md:hidden"
      >
        <div
          className={`grid gap-1 px-2 py-1.5 ${
            tabs.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-slate-500 hover:text-ink'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? 'text-primary' : 'text-slate-400'
                  }`}
                />
                <span className="truncate">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
