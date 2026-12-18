import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { COMPETITIONS, type FlowId } from '../data/mockData';

interface OrganizerViewProps {
  onNavigate: (flow: FlowId) => void;
}

export function OrganizerView({ onNavigate }: OrganizerViewProps) {
  const [requestedDemo, setRequestedDemo] = useState(false);

  return (
    <div>
      <section className="page-opener">
        <div className="container">
          <span className="eyebrow" style={{ marginBottom: '10px' }}>
            <span className="eyebrow__dot" />
            Dành cho Ban Tổ Chức / CLB &amp; Doanh nghiệp
          </span>
          <div className="page-opener__grid">
            <h1 className="display-page">
              TĂNG TỶ LỆ ĐỘI THI <span className="ember">HOÀN CHỈNH</span>
            </h1>
            <p className="page-opener__lede">
              Giảm tỷ lệ thí sinh đơn lẻ bỏ cuộc trước hạn nộp và nâng chất lượng bài dự thi nhờ cơ chế
              ghép đội bù trừ đa ngành &amp; điểm Trust Score.
            </p>
          </div>
        </div>
      </section>

      <section className="flow-workspace">
        <div className="container">
          <div className="stats-grid" style={{ marginBottom: '28px' }}>
            <div className="stat-card">
              <div className="stat-num ember">+42%</div>
              <div className="stat-card__label">Tỷ lệ thí sinh đơn lẻ ghép đủ đội trước hạn nộp</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">−64%</div>
              <div className="stat-card__label">Tỷ lệ đội bỏ thi giữa chừng vì lệch mục tiêu</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">94%</div>
              <div className="stat-card__label">Đội thi có đủ tối thiểu 2 mảng kỹ năng bù trừ</div>
            </div>
          </div>

          <div className="surface-card panel">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <h2 className="heading-card">Trạng thái ghép đội tại các cuộc thi đang mở</h2>
                <p style={{ fontSize: '14px', color: 'var(--bone-dim)', marginTop: '4px' }}>
                  Dữ liệu mô phỏng cho cổng điều phối Ban Tổ Chức trên Hustlyspace.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => setRequestedDemo(true)}
              >
                {requestedDemo ? (
                  <>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Đã ghi nhận đăng ký BTC
                  </>
                ) : (
                  <>
                    Mở trạm ghép đội cho cuộc thi mới
                    <ArrowRight size={15} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              {COMPETITIONS.map((comp) => (
                <div
                  key={comp.id}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--coal)',
                    border: '1px solid var(--line)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '15.5px' }}>{comp.title}</div>
                    <div style={{ fontSize: '13px', color: 'var(--bone-dim)' }}>
                      {comp.organizer} · Hạn nộp {comp.deadline}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                    <span className="badge badge--neutral">
                      <Users size={11} aria-hidden="true" />
                      {comp.registeredCrews} đội đủ người
                    </span>
                    <span className="badge badge--ok">
                      <ShieldCheck size={11} aria-hidden="true" />
                      Trust TB 95★
                    </span>
                    <button
                      type="button"
                      className="btn btn--subtle btn--sm"
                      onClick={() => onNavigate('match')}
                    >
                      Xem danh sách đội
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
