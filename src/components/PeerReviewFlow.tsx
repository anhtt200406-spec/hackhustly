import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  INITIAL_PEER_REVIEWS,
  PRAISE_TAGS,
  type AstronautProfile,
  type FlowId,
  type PeerReviewDraft,
} from '../data/mockData';

interface PeerReviewFlowProps {
  profile: AstronautProfile;
  reviewSubmitted: boolean;
  onSubmitReview: () => void;
  onNavigate: (flow: FlowId) => void;
}

function StarRatingRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="criteria-row">
      <div className="criteria-row__top">
        <span>{label}</span>
        <span className="mono" style={{ color: 'var(--bone)', fontWeight: 600 }}>
          {value}/5
        </span>
      </div>
      <div className="stars" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= value;
          return (
            <button
              key={star}
              type="button"
              className={`star-btn ${filled ? 'star-btn--filled' : ''}`}
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} sao cho ${label}`}
              onClick={() => onChange(star)}
            >
              <Star
                size={18}
                fill={filled ? 'currentColor' : 'none'}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PeerReviewFlow({
  profile,
  reviewSubmitted,
  onSubmitReview,
  onNavigate,
}: PeerReviewFlowProps) {
  const [reviews, setReviews] = useState<PeerReviewDraft[]>(INITIAL_PEER_REVIEWS);
  const [confirmed, setConfirmed] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (modalOpen && !dlg.open) dlg.showModal();
    if (!modalOpen && dlg.open) dlg.close();
  }, [modalOpen]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || 'closedBy' in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const outside = (e: PointerEvent) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dlg.close();
    };
    dlg.addEventListener('pointerdown', onDown);
    dlg.addEventListener('pointerup', onUp);
    return () => {
      dlg.removeEventListener('pointerdown', onDown);
      dlg.removeEventListener('pointerup', onUp);
    };
  }, []);

  const updateMember = (id: string, patch: Partial<PeerReviewDraft>) => {
    setReviews((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const toggleTag = (memberId: string, tag: string) => {
    setReviews((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const has = m.tags.includes(tag);
        return { ...m, tags: has ? m.tags.filter((t) => t !== tag) : [...m.tags, tag] };
      })
    );
  };

  const completedCount = reviews.filter(
    (m) => m.deadlineScore > 0 && m.contributionScore > 0 && m.communicationScore > 0
  ).length;

  const handleFinalSubmit = () => {
    if (!confirmed) return;
    onSubmitReview();
    setModalOpen(false);
  };

  const renderReviewFormBody = () => (
    <>
      {/* Progress bar */}
      <div
        className="surface-card"
        style={{
          padding: '14px 18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '14px',
        }}
      >
        <span style={{ fontSize: '14px', fontWeight: 600 }}>
          Đang đánh giá {completedCount}/{reviews.length} thành viên trong đội
        </span>
        <div className="progress-track" style={{ width: '200px' }}>
          <div
            className="progress-fill"
            style={{ width: `${(completedCount / reviews.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Teammate review cards */}
      {reviews.map((member, idx) => (
        <article key={member.id} className="review-member-card">
          {/* Left: Identity + 3 star criteria */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="member-chip">
              <span
                className={`avatar ${idx === 0 ? 'avatar--ember' : 'avatar--sage'}`}
                aria-hidden="true"
              >
                {member.initials}
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>{member.name}</div>
                <div style={{ fontSize: '12.5px', color: 'var(--bone-dim)' }}>{member.role}</div>
              </div>
            </div>

            <div className="criteria-stack">
              <StarRatingRow
                label="Đúng deadline & Tiến độ"
                value={member.deadlineScore}
                onChange={(val) => updateMember(member.id, { deadlineScore: val })}
              />
              <StarRatingRow
                label="Đóng góp thực tế"
                value={member.contributionScore}
                onChange={(val) => updateMember(member.id, { contributionScore: val })}
              />
              <StarRatingRow
                label="Giao tiếp & Hợp tác"
                value={member.communicationScore}
                onChange={(val) => updateMember(member.id, { communicationScore: val })}
              />
            </div>
          </div>

          {/* Right: Praise chips + short review */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="field">
              <span className="field__label">Thẻ khen ngợi nhanh</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {PRAISE_TAGS.map((tag) => {
                  const pressed = member.tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      className="chip"
                      style={{ padding: '5px 11px', fontSize: '11px' }}
                      aria-pressed={pressed}
                      onClick={() => toggleTag(member.id, tag)}
                    >
                      {pressed && <Check size={12} aria-hidden="true" />}
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="field">
              <label htmlFor={`review-${member.id}`} className="field__label">
                Review ngắn (ẩn danh)
              </label>
              <textarea
                id={`review-${member.id}`}
                className="field__textarea"
                value={member.reviewText}
                onChange={(e) => updateMember(member.id, { reviewText: e.target.value })}
                placeholder="Chia sẻ ngắn gọn về tinh thần trách nhiệm và sự phối hợp của đồng đội..."
              />
            </div>
          </div>
        </article>
      ))}

      {/* Honesty confirmation */}
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '14px',
          color: 'var(--bone-dim)',
          cursor: 'pointer',
        }}
      >
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          style={{ accentColor: 'var(--accent)', width: '16px', height: '16px' }}
        />
        <span>Tôi xác nhận đánh giá trung thực, khách quan, không thiên vị hoặc ác ý.</span>
      </label>
    </>
  );

  return (
    <div>
      {/* Page Opener */}
      <section className="page-opener">
        <div className="container">
          <span className="eyebrow" style={{ marginBottom: '10px' }}>
            <span className="eyebrow__dot" />
            Trust Score &amp; Anonymous Peer Review
          </span>
          <div className="page-opener__grid">
            <h1 className="display-page">
              ĐÁNH GIÁ ĐỒNG ĐỘI &amp; <span className="ember">TRUST SCORE</span>
            </h1>
            <p className="page-opener__lede">
              Vòng lặp xây dựng niềm tin sau mỗi cuộc thi: đánh giá chéo ẩn danh để ghi nhận những
              đồng đội đáng tin cậy và cảnh báo sớm hành vi bỏ cuộc giữa chừng.
            </p>
          </div>
        </div>
      </section>

      <section className="flow-workspace">
        <div className="container">
          {/* Completed Mission Summary Banner (matches background workspace in screenshot #2) */}
          <div className="surface-card completed-banner">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span className="badge badge--ok" style={{ width: 'fit-content' }}>
                <CheckCircle2 size={12} aria-hidden="true" />
                ĐÃ HOÀN THÀNH CUỘC THI (COMPLETED) · HẠN NỘP 19/12
              </span>
              <h2 className="heading-card" style={{ marginTop: '4px' }}>
                Crew #08: CodeCrafters — HACK@HUSTLY 2026
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--bone-dim)' }}>
                Cả 3 thành viên đã nộp sản phẩm đúng hạn. Hoàn tất đánh giá ẩn danh để mở khóa điểm Trust
                Score mới.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
              <span className="badge badge--gold mono" style={{ padding: '7px 14px', fontSize: '13px' }}>
                <Star size={14} fill="currentColor" aria-hidden="true" />
                Trust Score của bạn: {profile.trustScore}/100
              </span>

              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setModalOpen(true)}
              >
                Mở dạng Modal Pop-up
              </button>
            </div>
          </div>

          {/* Confirmation Banner after submission */}
          {reviewSubmitted && (
            <div
              className="status-banner"
              role="status"
              style={{ marginBottom: '24px', borderColor: 'var(--accent-border)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <ShieldCheck size={22} style={{ color: 'var(--signal-ok)', flexShrink: 0 }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '15.5px' }}>
                    Đã gửi đánh giá ẩn danh — Điểm Trust Score của bạn tăng lên {profile.trustScore}/100!
                  </div>
                  <div style={{ fontSize: '13.5px', color: 'var(--bone-dim)' }}>
                    Huy hiệu <strong style={{ color: 'var(--star-gold)' }}>Reliable Crew · 4.9★</strong> đã
                    được đồng bộ lên Thẻ Phi hành gia {profile.passId}.
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => onNavigate('pass')}
              >
                Xem trên Astronaut Pass
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Inline Full Review Panel */}
          <div className="surface-card panel">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <h2 className="heading-card">Đánh giá đồng đội &amp; Đóng góp Phi hành đoàn</h2>
                <p style={{ fontSize: '14px', color: 'var(--bone-dim)', marginTop: '4px' }}>
                  Cảm ơn bạn đã đồng hành cùng CodeCrafters. Đánh giá ẩn danh giúp xây dựng Trust Score
                  công bằng trên Hustlyspace.
                </p>
              </div>
              <span className="badge badge--neutral">
                <Lock size={11} aria-hidden="true" />
                Ẩn danh 100%
              </span>
            </div>

            {renderReviewFormBody()}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '1px solid var(--line)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12.5px',
                  color: 'var(--bone-faint)',
                }}
              >
                <Lock size={13} aria-hidden="true" />
                <span>Điểm Trust Score chỉ công bố sau khi tất cả thành viên hoàn thành đánh giá.</span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => onNavigate('match')}
                >
                  Bỏ qua
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  disabled={!confirmed || reviewSubmitted}
                  onClick={handleFinalSubmit}
                >
                  <Sparkles size={16} aria-hidden="true" />
                  {reviewSubmitted ? 'Đã cập nhật Trust Score' : 'Gửi đánh giá & Cập nhật Trust Score'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Native <dialog> Modal version of Peer Review (matches screenshot #2 overlay experience) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="peer-review-modal-title"
        onClose={() => setModalOpen(false)}
      >
        <div className="dialog-shell">
          <div className="dialog-header">
            <div>
              <span className="eyebrow" style={{ marginBottom: '6px' }}>
                <span className="eyebrow__dot" />
                Crew #08 · CodeCrafters
              </span>
              <h1 id="peer-review-modal-title" className="heading-card">
                Đánh giá đồng đội &amp; Đóng góp Phi hành đoàn
              </h1>
              <p style={{ fontSize: '13.5px', color: 'var(--bone-dim)', marginTop: '4px' }}>
                Cảm ơn bạn đã đồng hành cùng CodeCrafters! Đánh giá ẩn danh giúp xây dựng Trust Score công
                bằng.
              </p>
            </div>
            <button
              type="button"
              className="dialog-close"
              aria-label="Đóng hộp thoại đánh giá"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={18} />
            </button>
          </div>

          <div className="dialog-body">{renderReviewFormBody()}</div>

          <div className="dialog-footer">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--bone-faint)' }}>
                <Lock size={12} aria-hidden="true" />
                Đánh giá hoàn toàn ẩn danh
              </span>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => dialogRef.current?.close()}
                >
                  Bỏ qua
                </button>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  disabled={!confirmed || reviewSubmitted}
                  onClick={handleFinalSubmit}
                >
                  {reviewSubmitted ? 'Đã gửi đánh giá' : 'Gửi đánh giá & Cập nhật Trust Score'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
