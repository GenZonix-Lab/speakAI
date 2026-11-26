import { NavLink, Outlet, Link } from 'react-router-dom';
import {
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  Flame,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SUPPORTED_LANGUAGES } from '../../data/languages';
import { BrandLogo } from '../ui/BrandLogo';
import { NAVIGATION_GROUPS } from './navigationConfig';
import './AppShell.css';

export function AppShell() {
  const {
    activeLanguage,
    activeLanguageCode,
    setActiveLanguageCode,
    proficiencyLevel,
    streakDays,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileNavOpen,
    setMobileNavOpen,
    userProfile,
    leaveWorkspace,
  } = useApp();

  const renderNavGroups = (collapsed = false, onNavigate) =>
    NAVIGATION_GROUPS.map((group) => (
      <div key={group.id} className="mb-2">
        {!collapsed && <div className="gs-nav-group-title">{group.label}</div>}
        {group.items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `gs-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </div>
    ));

  return (
    <div className="gs-shell">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`gs-sidebar d-none d-lg-flex ${
          sidebarCollapsed ? 'is-collapsed' : ''
        }`}
        aria-label="Primary Sidebar Navigation"
      >
        <div className="gs-sidebar-header">
          <Link to="/" aria-label="Genzonix SpeakAI Home">
            <BrandLogo collapsed={sidebarCollapsed} size={32} />
          </Link>
          {!sidebarCollapsed && (
            <button
              type="button"
              className="gs-btn-ghost p-1"
              onClick={() => setSidebarCollapsed(true)}
              aria-label="Collapse sidebar"
            >
              <PanelLeftClose size={18} />
            </button>
          )}
        </div>

        <nav className="gs-sidebar-nav">{renderNavGroups(sidebarCollapsed)}</nav>

        <div className="p-3 border-top" style={{ borderColor: 'var(--gs-border-subtle)' }}>
          {sidebarCollapsed ? (
            <button
              type="button"
              className="gs-btn-ghost w-100 justify-content-center"
              onClick={() => setSidebarCollapsed(false)}
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen size={18} />
            </button>
          ) : (
            <div className="d-flex align-items-center justify-content-between gap-2">
              <div className="d-flex align-items-center gap-2 min-w-0">
                <div
                  className="d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    background: 'var(--gs-grad-brand)',
                    fontSize: '0.8rem',
                  }}
                >
                  {userProfile.avatarInitials}
                </div>
                <div className="min-w-0">
                  <div className="text-truncate fw-semibold" style={{ fontSize: '0.84rem' }}>
                    {userProfile.name}
                  </div>
                  <div className="text-truncate gs-text-dim" style={{ fontSize: '0.72rem' }}>
                    {userProfile.authMode}
                  </div>
                </div>
              </div>
              <Link
                to="/auth/sign-in"
                onClick={leaveWorkspace}
                className="gs-btn-ghost p-1"
                title="Sign out / Auth boundary"
                aria-label="Sign out"
              >
                <LogOut size={16} />
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <>
          <div
            className="gs-mobile-backdrop d-lg-none"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="gs-mobile-drawer d-lg-none" aria-label="Mobile Navigation">
            <div className="gs-sidebar-header">
              <Link to="/" onClick={() => setMobileNavOpen(false)}>
                <BrandLogo size={30} />
              </Link>
              <button
                type="button"
                className="gs-btn-ghost p-1"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="gs-sidebar-nav">
              {renderNavGroups(false, () => setMobileNavOpen(false))}
            </nav>
          </aside>
        </>
      )}

      {/* Main Content Column */}
      <div className="gs-main-column">
        <header className="gs-topbar">
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="gs-btn-ghost d-lg-none p-1"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
            <div className="d-lg-none">
              <BrandLogo size={28} />
            </div>
            <div className="d-none d-md-flex align-items-center gap-2">
              <span className="gs-pill gs-pill-violet">
                <Sparkles size={13} />
                {activeLanguage.name} · {proficiencyLevel}
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 gap-md-3">
            <div className="d-flex align-items-center gap-1 gs-pill gs-pill-warning">
              <Flame size={14} />
              <span>{streakDays}d streak</span>
            </div>

            <select
              aria-label="Select active learning language"
              className="gs-select py-1 px-2"
              style={{ width: 'auto', fontSize: '0.82rem' }}
              value={activeLanguageCode}
              onChange={(e) => setActiveLanguageCode(e.target.value)}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} · {lang.name}
                </option>
              ))}
            </select>

            <Link
              to="/app/conversation"
              className="gs-btn-primary py-1 px-3 d-none d-sm-inline-flex"
              style={{ fontSize: '0.82rem' }}
            >
              <Sparkles size={14} />
              Quick Speak
            </Link>
          </div>
        </header>

        <main className="gs-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
