import { useState } from 'react';
import { ArrowRight, Menu, Orbit, Star, X } from 'lucide-react';
import type { AstronautProfile, FlowId } from '../data/mockData';

interface HeaderProps {
  activeFlow: FlowId;
  onNavigate: (flow: FlowId) => void;
  profile: AstronautProfile;
}

const PRIMARY_NAV: { id: FlowId; label: string }[] = [
  { id: 'landing', label: 'Tổng quan' },
  { id: 'match', label: 'Ghép đội' },
  { id: 'pass', label: 'Hồ sơ' },
  { id: 'organizer', label: 'Ban tổ chức' },
];

const FLOW_TABS: { id: FlowId; num: string; label: string }[] = [
  { id: 'landing', num: '00', label: 'Landing Page' },
  { id: 'onboarding', num: '01', label: '1-Click AI Onboarding' },
  { id: 'pass', num: '02', label: 'Thẻ Phi hành gia' },
  { id: 'match', num: '03', label: 'Ghép đội Bù trừ' },
  { id: 'review', num: '04', label: 'Đánh giá & Trust Score' },
  { id: 'organizer', num: '05', label: 'Góc Ban tổ chức' },
];

export function Header({ activeFlow, onNavigate, profile }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleGo = (flow: FlowId) => {
    onNavigate(flow);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          {/* Left Navigation (Desktop) */}
          <nav className="site-nav" aria-label="Điều hướng chính">
            {PRIMARY_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className="site-nav__link"
                aria-current={activeFlow === item.id ? 'page' : undefined}
                onClick={() => handleGo(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Centered Brand Mark */}
          <button
            type="button"
            className="brand"
            onClick={() => handleGo('landing')}
            aria-label="Hustlyspace — Về trang chủ"
          >
            <span className="brand__mark" aria-hidden="true">
              <Orbit size={17} strokeWidth={2.2} />
            </span>
            <span className="brand__name">Hustlyspace</span>
            <span className="brand__tag">HACK@HUSTLY</span>
          </button>

          {/* Right Actions */}
          <div className="header-actions">
            <button
              type="button"
              className="profile-pill"
              onClick={() => handleGo('pass')}
              aria-label={`Xem Thẻ Phi hành gia của ${profile.name}`}
            >
              <span className="avatar avatar--ember" aria-hidden="true">
                {profile.initials}
              </span>
              <span className="profile-pill__meta">
                <span className="profile-pill__name">{profile.name.split(' ').slice(-2).join(' ')}</span>
                <span className="profile-pill__score">
                  {profile.trustScore} ★ Uy tín
                </span>
              </span>
            </button>

            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => handleGo(activeFlow === 'onboarding' ? 'match' : 'onboarding')}
            >
              {activeFlow === 'onboarding' ? 'Ghép đội' : 'Tạo Pass'}
              <ArrowRight size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Interactive Flow Switcher Ribbon */}
        <div className="flow-ribbon" role="region" aria-label="Chuyển nhanh từng luồng trải nghiệm">
          <div className="container flow-ribbon__inner">
            <span className="flow-ribbon__label">Luồng sản phẩm</span>
            {FLOW_TABS.map((tab) => {
              const active = activeFlow === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`flow-tab ${active ? 'flow-tab--active' : ''}`}
                  aria-current={active ? 'step' : undefined}
                  onClick={() => handleGo(tab.id)}
                >
                  <span className="flow-tab__num">{tab.num}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Full-screen Night Menu for mobile (<1024px) */}
      {mobileOpen && (
        <div className="mobile-menu" role="dialog" aria-label="Menu điều hướng">
          <div className="mobile-menu__links">
            {FLOW_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className="mobile-menu__item"
                aria-current={activeFlow === tab.id ? 'page' : undefined}
                onClick={() => handleGo(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="mono" style={{ fontSize: '14px', opacity: 0.7 }}>
                  {tab.num}
                </span>
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '16px',
              borderTop: '1px solid var(--line)',
            }}
          >
            <div>
              <div style={{ fontWeight: 600 }}>{profile.name}</div>
              <div style={{ fontSize: '13px', color: 'var(--bone-dim)' }}>{profile.primaryRole}</div>
            </div>
            <span className="badge badge--gold">
              <Star size={12} fill="currentColor" aria-hidden="true" />
              {profile.trustScore} Uy tín
            </span>
          </div>
        </div>
      )}
    </>
  );
}
