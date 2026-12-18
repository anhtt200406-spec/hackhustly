import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import {
  COMPETITIONS,
  CREWS,
  type AstronautProfile,
  type Competition,
  type Crew,
  type FlowId,
} from '../data/mockData';

interface SmartMatchFlowProps {
  profile: AstronautProfile;
  joinedCrews: string[];
  onJoinCrew: (crewId: string) => void;
  onNavigate: (flow: FlowId) => void;
}

type FilterKey = 'need-ba' | 'hack-hustly' | 'try-hard' | 'high-trust';

export function SmartMatchFlow({
  profile,
  joinedCrews,
  onJoinCrew,
  onNavigate,
}: SmartMatchFlowProps) {
  const [activeFilters, setActiveFilters] = useState<FilterKey[]>(['need-ba', 'try-hard']);
  const [selectedMissionId, setSelectedMissionId] = useState<string | null>(null);
  const [detailMission, setDetailMission] = useState<Competition | null>(null);
  const [chatCrew, setChatCrew] = useState<Crew | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [sentMessages, setSentMessages] = useState<Record<string, string[]>>({});

  const missionDialogRef = useRef<HTMLDialogElement>(null);
  const chatDialogRef = useRef<HTMLDialogElement>(null);

  // Sync native <dialog> modals + light-dismiss fallback for browsers lacking closedBy
  useEffect(() => {
    const dlg = missionDialogRef.current;
    if (!dlg) return;
    if (detailMission && !dlg.open) dlg.showModal();
    if (!detailMission && dlg.open) dlg.close();
  }, [detailMission]);

  useEffect(() => {
    const dlg = chatDialogRef.current;
    if (!dlg) return;
    if (chatCrew && !dlg.open) dlg.showModal();
    if (!chatCrew && dlg.open) dlg.close();
  }, [chatCrew]);

  useEffect(() => {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const dialogs = [missionDialogRef.current, chatDialogRef.current].filter(
      (d): d is HTMLDialogElement => Boolean(d)
    );
    const cleanups = dialogs.map((dialog) => {
      let pressedOutside = false;
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  }, []);

  const toggleFilter = (key: FilterKey) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const filteredCrews = CREWS.filter((crew) => {
    if (selectedMissionId && crew.competitionId !== selectedMissionId) return false;
    if (activeFilters.includes('need-ba') && crew.openSeatRoleKey !== 'ba') return false;
    if (activeFilters.includes('hack-hustly') && crew.competitionId !== 'hack-hustly-2026') return false;
    if (activeFilters.includes('try-hard') && crew.goal !== 'try-hard') return false;
    if (activeFilters.includes('high-trust') && crew.trustScore < 94) return false;
    return true;
  });

  const openChatFor = (crew: Crew) => {
    setChatCrew(crew);
    setChatInput(
      `Chào ${crew.name}, mình là ${profile.name} (${profile.primaryRole}). Mình thấy đội đang cần vị trí ${crew.openSeatRole}, rất muốn trao đổi thêm về hướng giải bài thi!`
    );
  };

  const handleSendChat = (e: FormEvent) => {
    e.preventDefault();
    if (!chatCrew || !chatInput.trim()) return;
    setSentMessages((prev) => ({
      ...prev,
      [chatCrew.id]: [...(prev[chatCrew.id] ?? []), chatInput.trim()],
    }));
    setChatInput('');
  };

  return (
    <div>
      {/* Page Opener */}
      <section className="page-opener">
        <div className="container">
          <span className="eyebrow" style={{ marginBottom: '10px' }}>
            <span className="eyebrow__dot" />
            Smart Complementary Match
          </span>
          <div className="page-opener__grid">
            <h1 className="display-page">
              GHÉP ĐỘI CÙNG <span className="ember">HUSTLY SPACE</span>
            </h1>
            <p className="page-opener__lede">
              Đội thi bù trừ kỹ năng phù hợp nhất với{' '}
              <strong style={{ color: 'var(--bone)' }}>{profile.name}</strong> ({profile.primaryRole}).
            </p>
          </div>
        </div>
      </section>

      <section className="flow-workspace">
        <div className="container">
          {/* Interactive Filter Chips + Match Formula Transparency */}
          <div className="filter-bar">
            <div className="filter-bar__chips" role="group" aria-label="Bộ lọc ghép đội thông minh">
              <button
                type="button"
                className="chip"
                aria-pressed={activeFilters.includes('need-ba')}
                onClick={() => toggleFilter('need-ba')}
              >
                {activeFilters.includes('need-ba') && <Check size={13} aria-hidden="true" />}
                Đội đang tìm BA
              </button>
              <button
                type="button"
                className="chip"
                aria-pressed={activeFilters.includes('hack-hustly')}
                onClick={() => toggleFilter('hack-hustly')}
              >
                {activeFilters.includes('hack-hustly') && <Check size={13} aria-hidden="true" />}
                HACK@HUSTLY
              </button>
              <button
                type="button"
                className="chip"
                aria-pressed={activeFilters.includes('try-hard')}
                onClick={() => toggleFilter('try-hard')}
              >
                {activeFilters.includes('try-hard') && <Check size={13} aria-hidden="true" />}
                Mục tiêu: Try-hard
              </button>
              <button
                type="button"
                className="chip"
                aria-pressed={activeFilters.includes('high-trust')}
                onClick={() => toggleFilter('high-trust')}
              >
                {activeFilters.includes('high-trust') && <Check size={13} aria-hidden="true" />}
                Uy tín ≥ 94
              </button>
              {(activeFilters.length > 0 || selectedMissionId) && (
                <button
                  type="button"
                  className="chip"
                  style={{ borderStyle: 'dashed' }}
                  onClick={() => {
                    setActiveFilters([]);
                    setSelectedMissionId(null);
                  }}
                >
                  Xem tất cả ({CREWS.length})
                </button>
              )}
            </div>

            <div className="formula-pill" title="Công thức chấm điểm ghép đội bù trừ">
              Match = 0.4×SkillComplement + 0.35×Goal + 0.25×Trust
            </div>
          </div>

          {/* 2-Column Match Grid */}
          <div className="match-grid">
            {/* Left Column: Suggested Competitions (Missions) */}
            <div className="col-stack">
              <div className="col-heading">
                <span className="eyebrow">Cuộc thi gợi ý</span>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--bone-faint)' }}>
                  TOP {COMPETITIONS.length}
                </span>
              </div>

              {COMPETITIONS.map((comp) => {
                const isSelected = selectedMissionId === comp.id;
                return (
                  <article
                    key={comp.id}
                    className={`surface-card surface-card--interactive mission-card ${
                      isSelected ? 'mission-card--selected' : ''
                    }`}
                  >
                    <div className="mission-card__top">
                      <div>
                        <h2 style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.25 }}>{comp.title}</h2>
                        <div style={{ fontSize: '13px', color: 'var(--bone-dim)', marginTop: '3px' }}>
                          {comp.category} · {comp.prize}
                        </div>
                      </div>

                      <div className="mission-card__match">
                        <div className="mission-card__pct">{comp.matchPercent}%</div>
                        <div className="mono" style={{ fontSize: '11px', color: 'var(--bone-faint)' }}>
                          MATCH
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <span className="badge badge--ember">
                        <Calendar size={11} aria-hidden="true" />
                        Hạn nộp {comp.deadline}
                      </span>
                      <span className="badge badge--neutral">{comp.registeredCrews} đội</span>
                    </div>

                    <div className="mission-card__note">
                      <span className="mono ember" style={{ fontSize: '11px', display: 'block', marginBottom: '2px' }}>
                        AI NOTE
                      </span>
                      {comp.aiNote}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        type="button"
                        className="btn btn--subtle btn--sm"
                        style={{ flex: 1 }}
                        onClick={() => setDetailMission(comp)}
                      >
                        Chi tiết
                      </button>
                      <button
                        type="button"
                        className={`btn btn--sm ${isSelected ? 'btn--primary' : 'btn--ghost'}`}
                        onClick={() =>
                          setSelectedMissionId((prev) => (prev === comp.id ? null : comp.id))
                        }
                      >
                        {isSelected ? 'Đang lọc' : 'Lọc đội'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Column: Crews with Open Seats */}
            <div className="col-stack">
              <div className="col-heading">
                <span className="eyebrow">Đội thi đang tìm thành viên (Phi thuyền)</span>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--bone-faint)' }}>
                  {filteredCrews.length} KẾT QUẢ PHÙ HỢP
                </span>
              </div>

              {filteredCrews.length === 0 ? (
                <div className="surface-card panel" style={{ alignItems: 'center', textAlign: 'center', padding: '48px 24px' }}>
                  <p style={{ color: 'var(--bone-dim)' }}>
                    Chưa có Phi thuyền nào khớp cùng lúc tất cả bộ lọc đang bật.
                  </p>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => {
                      setActiveFilters([]);
                      setSelectedMissionId(null);
                    }}
                  >
                    Đặt lại bộ lọc
                  </button>
                </div>
              ) : (
                filteredCrews.map((crew) => {
                  const hasJoined = joinedCrews.includes(crew.id);
                  const sentCount = sentMessages[crew.id]?.length ?? 0;

                  return (
                    <article key={crew.id} className="surface-card surface-card--interactive crew-card">
                      {/* Top Header */}
                      <div className="crew-card__top">
                        <div className="crew-card__title-wrap">
                          <h2 style={{ fontSize: '20px', fontWeight: 700 }}>
                            {crew.code} · {crew.name}
                          </h2>
                          <span className="badge badge--ember mono">{crew.matchPercent}% MATCH</span>
                          <span className="badge badge--neutral">
                            <Trophy size={11} aria-hidden="true" />
                            {crew.goalLabel}
                          </span>
                        </div>

                        <span className="badge badge--gold mono">
                          <Star size={12} fill="currentColor" aria-hidden="true" />
                          {crew.trustScore} Uy tín
                        </span>
                      </div>

                      <div style={{ fontSize: '12.5px', color: 'var(--bone-faint)', marginTop: '-10px' }}>
                        Nhiệm vụ: <strong style={{ color: 'var(--bone-dim)' }}>{crew.competitionName}</strong>
                      </div>

                      {/* Middle Split: Current Members vs Open Seat */}
                      <div className="crew-card__body">
                        <div>
                          <span className="field__label">
                            Thành viên hiện tại ({crew.members.length}/{crew.maxSeats})
                          </span>
                          <div className="members-list">
                            {crew.members.map((m) => (
                              <div key={m.name} className="member-chip">
                                <span className={`avatar avatar--${m.accentTone}`} aria-hidden="true">
                                  {m.initials}
                                </span>
                                <div>
                                  <div className="member-chip__name">{m.name}</div>
                                  <div className="member-chip__role">{m.role}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="field__label">Vị trí đang tìm (Open Seat)</span>
                          <div className="open-seat">
                            <span className="open-seat__plus" aria-hidden="true">
                              <Plus size={18} />
                            </span>
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '14px', color: 'var(--bone)' }}>
                                Tìm 1 {crew.openSeatRole}
                              </div>
                              <div style={{ fontSize: '12.5px', color: 'var(--bone-dim)' }}>
                                {crew.openSeatHint}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Footer: AI Reason + Actions */}
                      <div className="crew-card__foot">
                        <div className="crew-card__ai">
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              color: 'var(--accent)',
                              fontWeight: 700,
                              fontSize: '12px',
                              marginInlineEnd: '6px',
                            }}
                          >
                            <Sparkles size={13} aria-hidden="true" />
                            AI MATCH:
                          </span>
                          {crew.aiReason}
                        </div>

                        <div className="crew-card__actions">
                          <button
                            type="button"
                            className={`btn btn--sm ${hasJoined ? 'btn--success' : 'btn--primary'}`}
                            onClick={() => onJoinCrew(crew.id)}
                          >
                            {hasJoined ? (
                              <>
                                <Check size={15} aria-hidden="true" />
                                Đã gửi yêu cầu
                              </>
                            ) : (
                              <>
                                Xin lên tàu
                                <ArrowRight size={15} aria-hidden="true" />
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            onClick={() => openChatFor(crew)}
                          >
                            <MessageSquare size={14} aria-hidden="true" />
                            {sentCount > 0 ? `Đã nhắn (${sentCount})` : 'Nhắn tin hỏi thăm'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}

              {/* Bridge Card to Flow 04 (Completed Mission Peer Review) */}
              <div
                className="surface-card"
                style={{
                  padding: '22px 24px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  borderInlineStart: '3px solid var(--signal-ok)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ShieldCheck size={22} style={{ color: 'var(--signal-ok)', flexShrink: 0 }} aria-hidden="true" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15px' }}>
                      Nhiệm vụ đã hoàn thành: Crew #08 · CodeCrafters
                    </div>
                    <div style={{ fontSize: '13.5px', color: 'var(--bone-dim)' }}>
                      Đánh giá ẩn danh đồng đội sau HACK@HUSTLY 2026 để cập nhật điểm Trust Score.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn--subtle btn--sm"
                  onClick={() => onNavigate('review')}
                >
                  Mở đánh giá đồng đội
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Native <dialog> — Mission Details */}
      <dialog
        ref={missionDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="mission-dialog-title"
        onClose={() => setDetailMission(null)}
      >
        {detailMission && (
          <div className="dialog-shell">
            <div className="dialog-header">
              <div>
                <span className="badge badge--ember" style={{ marginBottom: '8px' }}>
                  {detailMission.category} · {detailMission.matchPercent}% MATCH
                </span>
                <h1 id="mission-dialog-title" className="heading-card">
                  {detailMission.title}
                </h1>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label="Đóng chi tiết cuộc thi"
                onClick={() => missionDialogRef.current?.close()}
              >
                <X size={18} />
              </button>
            </div>

            <div className="dialog-body">
              <p style={{ color: 'var(--bone-dim)', fontSize: '15px' }}>{detailMission.description}</p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '12px',
                }}
              >
                <div className="surface-card" style={{ padding: '14px' }}>
                  <div className="spec-item__label">Đơn vị tổ chức</div>
                  <div className="spec-item__value" style={{ marginTop: '4px' }}>
                    {detailMission.organizer}
                  </div>
                </div>
                <div className="surface-card" style={{ padding: '14px' }}>
                  <div className="spec-item__label">Tổng giải thưởng</div>
                  <div className="spec-item__value ember" style={{ marginTop: '4px' }}>
                    {detailMission.prize}
                  </div>
                </div>
                <div className="surface-card" style={{ padding: '14px' }}>
                  <div className="spec-item__label">Hình thức</div>
                  <div className="spec-item__value" style={{ marginTop: '4px' }}>
                    {detailMission.format}
                  </div>
                </div>
              </div>

              <div className="ai-insight-callout">
                <strong style={{ color: 'var(--bone)' }}>Lý do AI gợi ý: </strong>
                {detailMission.aiNote}
              </div>
            </div>

            <div className="dialog-footer">
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => missionDialogRef.current?.close()}
                >
                  Đóng
                </button>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => {
                    setSelectedMissionId(detailMission.id);
                    setActiveFilters([]);
                    missionDialogRef.current?.close();
                  }}
                >
                  Xem các đội thi cuộc thi này
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>

      {/* Native <dialog> — Quick Message to Crew */}
      <dialog
        ref={chatDialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="chat-dialog-title"
        onClose={() => setChatCrew(null)}
      >
        {chatCrew && (
          <div className="dialog-shell">
            <div className="dialog-header">
              <div>
                <span className="eyebrow" style={{ marginBottom: '6px' }}>
                  <span className="eyebrow__dot" />
                  Hỏi thăm trước khi lên tàu
                </span>
                <h1 id="chat-dialog-title" className="heading-card">
                  {chatCrew.code} · {chatCrew.name}
                </h1>
              </div>
              <button
                type="button"
                className="dialog-close"
                aria-label="Đóng cửa sổ nhắn tin"
                onClick={() => chatDialogRef.current?.close()}
              >
                <X size={18} />
              </button>
            </div>

            <div className="dialog-body">
              <div className="surface-card" style={{ padding: '14px 16px', fontSize: '13.5px', color: 'var(--bone-dim)' }}>
                Thẻ Phi hành gia (<span className="mono">{profile.passId}</span> · Trust Score{' '}
                <strong style={{ color: 'var(--star-gold)' }}>{profile.trustScore}★</strong>) sẽ được đính
                kèm tự động cùng tin nhắn để đội trưởng nắm nhanh năng lực của bạn.
              </div>

              {(sentMessages[chatCrew.id] ?? []).length > 0 && (
                <div style={{ display: 'grid', gap: '8px' }}>
                  {(sentMessages[chatCrew.id] ?? []).map((msg, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                        fontSize: '14px',
                      }}
                    >
                      <div className="mono" style={{ fontSize: '11px', color: 'var(--accent)', marginBottom: '4px' }}>
                        BẠN · VỪA GỬI
                      </div>
                      {msg}
                    </div>
                  ))}
                </div>
              )}

              <form id="crew-chat-form" onSubmit={handleSendChat} className="field">
                <label htmlFor="crew-chat-msg" className="field__label">
                  Lời nhắn tới đội trưởng ({chatCrew.members[0]?.name})
                </label>
                <textarea
                  id="crew-chat-msg"
                  className="field__textarea"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Giới thiệu nhanh kỹ năng & lịch trống của bạn..."
                />
              </form>
            </div>

            <div className="dialog-footer">
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => chatDialogRef.current?.close()}
                >
                  Đóng
                </button>
                <button type="submit" form="crew-chat-form" className="btn btn--primary btn--sm">
                  <Send size={14} aria-hidden="true" />
                  Gửi tin nhắn
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
