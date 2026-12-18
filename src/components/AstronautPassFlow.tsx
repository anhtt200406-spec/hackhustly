import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Edit3,
  Orbit,
  Radar,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import type { AstronautProfile, CommitmentType, FlowId, GoalType, SkillMetric } from '../data/mockData';

interface AstronautPassFlowProps {
  profile: AstronautProfile;
  onUpdateProfile: (next: AstronautProfile) => void;
  onNavigate: (flow: FlowId) => void;
}

const COMMITMENT_LABELS: Record<CommitmentType, string> = {
  lt5: '< 5h / tuần',
  '5-10': '5 – 10h / tuần',
  gt10: '10 – 15h / tuần',
};

function SkillRadarChart({ skills }: { skills: SkillMetric[] }) {
  const cx = 220;
  const cy = 166;
  const maxR = 94;
  const rings = [0.25, 0.5, 0.75, 1];
  const total = skills.length;

  const pointAt = (index: number, ratio: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const polygonPoints = (ratioOrValues: number | number[]) =>
    skills
      .map((_, i) => {
        const ratio = Array.isArray(ratioOrValues) ? ratioOrValues[i] / 10 : ratioOrValues;
        const p = pointAt(i, ratio);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      })
      .join(' ');

  const scorePoints = skills.map((s) => s.score);

  return (
    <svg
      className="radar-svg"
      viewBox="0 0 440 332"
      role="img"
      aria-label="Biểu đồ Radar phân tích 5 trục kỹ năng từ CV"
    >
      {/* Concentric web */}
      {rings.map((r) => (
        <polygon
          key={r}
          points={polygonPoints(r)}
          fill="none"
          stroke="rgba(241, 238, 230, 0.12)"
          strokeWidth="1"
        />
      ))}

      {/* Axis spokes */}
      {skills.map((s, i) => {
        const edge = pointAt(i, 1);
        return (
          <line
            key={s.axis}
            x1={cx}
            y1={cy}
            x2={edge.x}
            y2={edge.y}
            stroke="rgba(241, 238, 230, 0.12)"
            strokeWidth="1"
          />
        );
      })}

      {/* Data area in celestial cerulean blue */}
      <polygon
        points={polygonPoints(scorePoints)}
        fill="rgba(56, 182, 220, 0.22)"
        stroke="#5ec8e8"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Vertex points + clean labels */}
      {skills.map((s, i) => {
        const valPoint = pointAt(i, s.score / 10);
        const labelPoint = pointAt(i, 1.22);
        const anchor =
          Math.abs(labelPoint.x - cx) < 18
            ? 'middle'
            : labelPoint.x > cx
              ? 'start'
              : 'end';
        const yOffset = labelPoint.y < cy - maxR * 0.8 ? -10 : 0;

        return (
          <g key={s.axis}>
            <circle
              cx={valPoint.x}
              cy={valPoint.y}
              r="4.2"
              fill="#060c14"
              stroke="#7dd3ed"
              strokeWidth="2"
            />
            <text
              x={labelPoint.x}
              y={labelPoint.y + yOffset - 3}
              textAnchor={anchor}
              fill="#f4f8fc"
              fontSize="12"
              fontWeight="600"
              fontFamily="Be Vietnam Pro, sans-serif"
            >
              {s.shortLabel}
            </text>
            <text
              x={labelPoint.x}
              y={labelPoint.y + yOffset + 13}
              textAnchor={anchor}
              fill="#7dd3ed"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {s.score.toFixed(1)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function AstronautPassFlow({
  profile,
  onUpdateProfile,
  onNavigate,
}: AstronautPassFlowProps) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftRole, setDraftRole] = useState(profile.primaryRole);
  const [draftSchool, setDraftSchool] = useState(profile.school);
  const [draftGoal, setDraftGoal] = useState<GoalType>(profile.goal);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim() || profile.name;
    const parts = cleaned.split(/\s+/);
    const initials =
      parts.length >= 2
        ? `${parts[parts.length - 2][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
        : cleaned.slice(0, 2).toUpperCase();

    onUpdateProfile({
      ...profile,
      name: cleaned,
      initials,
      primaryRole: draftRole.trim() || profile.primaryRole,
      school: draftSchool.trim() || profile.school,
      goal: draftGoal,
    });
    setEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div>
      <section className="page-opener">
        <div className="container">
          <div className="stepper" aria-label="Tiến độ khởi tạo hồ sơ">
            <span className="stepper__dot stepper__dot--done" aria-label="Đã xong bước 1">
              <Check size={13} />
            </span>
            <span className="stepper__bar" aria-hidden="true">
              <span className="stepper__bar-fill" style={{ width: '100%' }} />
            </span>
            <span className="stepper__dot stepper__dot--active">2</span>
            <span style={{ fontSize: '13px', color: 'var(--bone-dim)', marginInlineStart: '4px' }}>
              Bước 2/2: Thẻ Phi hành gia &amp; Radar kỹ năng AI
            </span>
          </div>

          <div className="page-opener__grid">
            <h1 className="display-page">
              THẺ <span className="ember">PHI HÀNH GIA</span> CỦA BẠN
            </h1>
            <p className="page-opener__lede">
              Hồ sơ đã được chuẩn hóa để các đội thi thấy ngay năng lực thật, mức cam kết thời gian
              và độ uy tín trước khi ghép cặp.
            </p>
          </div>
        </div>
      </section>

      <section className="flow-workspace">
        <div className="container">
          {/* Status Completion Banner */}
          <div className="status-banner" role="status">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <CheckCircle2 size={20} style={{ color: 'var(--signal-ok)', flexShrink: 0 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>
                  AI đã phân tích xong — Thẻ Phi hành gia của bạn đã sẵn sàng
                </div>
                <div style={{ fontSize: '13px', color: 'var(--bone-dim)' }}>
                  Đã chuẩn hóa {profile.standardizedCount} kỹ năng từ{' '}
                  <span className="mono">{profile.cvFileName}</span>
                </div>
              </div>
            </div>

            {savedNotice && <span className="badge badge--ok">Đã cập nhật hồ sơ</span>}
          </div>

          {/* Inline Edit Panel (when requested) */}
          {editing && (
            <form
              onSubmit={handleSave}
              className="surface-card panel"
              style={{ marginBottom: '24px', borderColor: 'var(--accent-border)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2 className="heading-card">Chỉnh sửa nhanh Thẻ Phi hành gia</h2>
                <button type="button" className="btn btn--subtle btn--sm" onClick={() => setEditing(false)}>
                  Hủy
                </button>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '18px',
                }}
              >
                <div className="field">
                  <label htmlFor="edit-name" className="field__label">
                    Họ và tên
                  </label>
                  <input
                    id="edit-name"
                    type="text"
                    className="field__input"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-role" className="field__label">
                    Vai trò chính
                  </label>
                  <input
                    id="edit-role"
                    type="text"
                    className="field__input"
                    value={draftRole}
                    onChange={(e) => setDraftRole(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-school" className="field__label">
                    Trường học
                  </label>
                  <input
                    id="edit-school"
                    type="text"
                    className="field__input"
                    value={draftSchool}
                    onChange={(e) => setDraftSchool(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="edit-goal" className="field__label">
                    Mục tiêu
                  </label>
                  <select
                    id="edit-goal"
                    className="field__input"
                    style={{ backgroundColor: 'var(--slab)' }}
                    value={draftGoal}
                    onChange={(e) => setDraftGoal(e.target.value as GoalType)}
                  >
                    <option value="try-hard">Try-hard lấy giải</option>
                    <option value="explore">Trải nghiệm &amp; Học hỏi</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="submit" className="btn btn--primary btn--sm">
                  Lưu thay đổi
                </button>
              </div>
            </form>
          )}

          {/* Main 2-Column Pass + Radar Layout */}
          <div className="pass-grid">
            {/* Left: Astronaut Pass Card */}
            <aside className="pass-card" aria-label="Thẻ Phi hành gia">
              <div className="pass-card__head">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Orbit size={15} className="ember" aria-hidden="true" />
                  HUSTLYSPACE · ASTRONAUT PASS
                </span>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--bone-dim)' }}>
                  {profile.passId}
                </span>
              </div>

              <div className="pass-card__identity">
                <div className="avatar avatar--ember avatar--lg" aria-hidden="true">
                  {profile.initials}
                </div>
                <div>
                  <h2 style={{ fontSize: '21px', fontWeight: 700, lineHeight: 1.2 }}>{profile.name}</h2>
                  <p style={{ fontSize: '13.5px', color: 'var(--accent)', marginTop: '4px', fontWeight: 600 }}>
                    {profile.primaryRole}
                  </p>
                </div>
              </div>

              <div className="pass-card__specs">
                <div className="spec-item">
                  <span className="spec-item__label">Trường</span>
                  <span className="spec-item__value">{profile.school}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="spec-item">
                    <span className="spec-item__label">Mục tiêu</span>
                    <span className="spec-item__value">
                      {profile.goal === 'try-hard' ? 'Try-hard lấy giải' : 'Trải nghiệm & Học hỏi'}
                    </span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-item__label">Quỹ thời gian</span>
                    <span className="spec-item__value mono">{COMMITMENT_LABELS[profile.commitment]}</span>
                  </div>
                </div>
                <div className="spec-item">
                  <span className="spec-item__label">Điểm uy tín (Trust Score)</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '3px' }}>
                    <span className="mono" style={{ fontSize: '17px', fontWeight: 700, color: 'var(--star-gold)' }}>
                      {profile.trustScore} / 100
                    </span>
                    <span className="badge badge--gold">
                      <Star size={11} fill="currentColor" aria-hidden="true" />
                      {profile.trustRank}
                    </span>
                    <span className="badge badge--ok">Verified</span>
                  </div>
                </div>
              </div>

              {/* 4 Verification cells */}
              <div className="trust-badges-grid">
                {profile.verifications.map((v) => (
                  <div key={v.label} className="trust-badge-cell">
                    <ShieldCheck size={15} aria-hidden="true" />
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--bone)', lineHeight: 1.2 }}>{v.label}</div>
                      <div style={{ fontSize: '11px', color: 'var(--bone-faint)' }}>{v.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean serial / pass code footer */}
              <div className="pass-card__serial">
                <span>ID // HUST-2026-{profile.passId.replace('#', '')}</span>
                <span>ORBIT CLEARANCE: L3</span>
              </div>
            </aside>

            {/* Right: AI Radar + Insights */}
            <div className="pass-right-stack">
              {/* Radar Analysis Panel */}
              <div className="surface-card panel">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Radar size={18} className="ember" aria-hidden="true" />
                    <h2 className="heading-card">Kỹ năng &amp; Điểm mạnh (AI Radar Analysis)</h2>
                  </div>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--bone-faint)' }}>
                    SCALE 0 – 10
                  </span>
                </div>

                <div className="radar-layout">
                  <SkillRadarChart skills={profile.skills} />

                  <div>
                    <div className="skill-bars">
                      {profile.skills.map((s) => (
                        <div key={s.axis} className="skill-bar-row">
                          <div className="skill-bar-row__meta">
                            <span style={{ color: 'var(--bone-dim)' }}>{s.axis}</span>
                            <span className="mono" style={{ fontWeight: 600 }}>
                              {s.score.toFixed(1)}
                            </span>
                          </div>
                          <div className="progress-track">
                            <div
                              className="progress-fill"
                              style={{
                                width: `${s.score * 10}%`,
                                backgroundColor: s.score >= 8 ? 'var(--accent)' : 'var(--stone)',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="hashtag-list" aria-label="Thẻ kỹ năng trích xuất">
                      {profile.hashtags.map((tag) => (
                        <span key={tag} className="chip chip--muted mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Insights Panel */}
              <div className="surface-card ai-insight-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Sparkles size={18} className="ember" aria-hidden="true" />
                  <h2 className="heading-card">AI Insights &amp; Đánh giá từ CV</h2>
                </div>

                <p style={{ color: 'var(--bone-dim)', fontSize: '15px' }}>{profile.aiSummary}</p>

                <div className="ai-insight-callout">
                  <strong style={{ color: 'var(--bone)' }}>Điểm bổ khuyết lý tưởng: </strong>
                  {profile.aiGap}
                </div>

                <p style={{ fontSize: '14px', color: 'var(--bone-dim)' }}>
                  <strong style={{ color: 'var(--accent)' }}>Gợi ý điều phối: </strong>
                  {profile.aiSuggestion}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="pass-actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setEditing((prev) => !prev)}
            >
              <Edit3 size={16} aria-hidden="true" />
              Sửa thông tin hồ sơ
            </button>

            <button
              type="button"
              className="btn btn--primary btn--lg"
              onClick={() => onNavigate('match')}
            >
              Tìm Phi thuyền &amp; Cuộc thi phù hợp
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
