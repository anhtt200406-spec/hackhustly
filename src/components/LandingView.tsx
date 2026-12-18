import { useState } from 'react';
import { ArrowRight, Check, Compass, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { FLOW_PICKER_ITEMS, type AstronautProfile, type FlowId } from '../data/mockData';

interface LandingViewProps {
  profile: AstronautProfile;
  onNavigate: (flow: FlowId) => void;
}

export function LandingView({ profile, onNavigate }: LandingViewProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const currentFlow = FLOW_PICKER_ITEMS[selectedIdx];

  return (
    <div>
      {/* =========================================================
          HERO — Near-black obsidian canvas, orbital geometry, flush-right headline
          ========================================================= */}
      <section className="hero">
        {/* Clean restrained space orbital schematic */}
        <svg className="hero__orbit-art" viewBox="0 0 680 680" fill="none" aria-hidden="true">
          <circle cx="310" cy="340" r="260" stroke="rgba(241, 238, 230, 0.07)" strokeWidth="1" />
          <circle
            cx="310"
            cy="340"
            r="190"
            stroke="rgba(241, 238, 230, 0.09)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle cx="310" cy="340" r="118" stroke="rgba(255, 91, 36, 0.22)" strokeWidth="1" />
          <circle cx="310" cy="340" r="42" fill="rgba(255, 91, 36, 0.06)" stroke="rgba(255, 91, 36, 0.45)" strokeWidth="1.2" />
          {/* Orbiting beacon dots */}
          <circle cx="498" cy="248" r="5" fill="#ff5b24" />
          <circle cx="170" cy="212" r="3.5" fill="#f1eee6" fillOpacity="0.65" />
          <circle cx="390" cy="512" r="3" fill="#e5b85c" fillOpacity="0.8" />
          {/* Subtle coordinate hairlines */}
          <line x1="50" y1="340" x2="570" y2="340" stroke="rgba(241, 238, 230, 0.05)" />
          <line x1="310" y1="80" x2="310" y2="600" stroke="rgba(241, 238, 230, 0.05)" />
        </svg>

        <div className="container hero__grid">
          {/* Left column: restrained telemetry card */}
          <div className="hero__telemetry">
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              Trạm điều phối Phi hành đoàn · 2026
            </span>

            <div className="telemetry-card">
              <div className="telemetry-card__top">
                <span className="mono" style={{ fontSize: '12px', color: 'var(--bone-dim)' }}>
                  STATION // HUSTLY-01
                </span>
                <span className="badge badge--ok">Đang mở ghép đội</span>
              </div>

              <div className="telemetry-card__rows">
                <div className="telemetry-row">
                  <span className="telemetry-row__label">Phi hành gia hoạt động</span>
                  <span className="telemetry-row__val">2,540+</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-row__label">Cuộc thi đang nhận đội</span>
                  <span className="telemetry-row__val">200+</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-row__label">Thời gian tạo hồ sơ AI</span>
                  <span className="telemetry-row__val ember">10 giây</span>
                </div>
                <div className="telemetry-row">
                  <span className="telemetry-row__label">Hồ sơ hiện tại</span>
                  <span className="telemetry-row__val">
                    {profile.passId} · {profile.trustScore}★
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: design.md flush-right stacked italic headline with ember last word */}
          <div className="hero__headline-col">
            <h1 className="display-hero">
              GHÉP ĐỘI ĐÚNG VAI
              <br />
              CÙNG CHUNG QUỸ ĐẠO
              <br />
              <span className="ember">KHÔNG BÙNG KÈO</span>
            </h1>

            <p className="hero__subtitle">
              Chuyển hóa Hustlyspace từ bảng tin cuộc thi thành trạm điều phối Phi hành đoàn thông minh:
              tải 1 file CV PDF để AI bóc tách kỹ năng trong 10 giây, ghép vào đội đang khuyết đúng ghế
              trống và kiểm chứng độ uy tín trước khi lên tàu.
            </p>

            <div className="hero__actions">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => onNavigate('onboarding')}
              >
                Khởi tạo Thẻ Phi hành gia
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="hero__link"
                onClick={() => onNavigate('match')}
              >
                Xem Phi thuyền đang tìm người
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar: caption left + breathing ember scroll cue center */}
        <div className="container hero__footer">
          <div className="hero__caption">
            <span className="eyebrow__dot" />
            <span>Dành cho sinh viên Đại học, HS THPT &amp; Ban tổ chức cuộc thi tại Việt Nam</span>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span className="mono" style={{ fontSize: '10px', letterSpacing: '0.16em', color: 'var(--bone-faint)' }}>
              CUỘN XUỐNG
            </span>
            <span className="scroll-cue__line" />
          </div>

          <span className="mono" style={{ fontSize: '11.5px', color: 'var(--bone-faint)' }}>
            HACK@HUSTLY PROTOTYPE
          </span>
        </div>
      </section>

      {/* =========================================================
          BAND 2: METRICS & PAIN POINTS SOLVED (Coal band)
          ========================================================= */}
      <section className="band band--coal">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ marginBottom: '12px' }}>
                <span className="eyebrow__dot" />
                Vấn đề cốt lõi
              </span>
              <h2 className="heading-section">
                HẾT CẢNH ĐIỀN FORM DÀI
                <br />
                VÀ LẠC GIỮA <span className="ember-italic">NHÓM CHỢ</span>
              </h2>
            </div>
            <p className="section-head__lede">
              Sinh viên giỏi thường bỏ cuộc không phải vì thiếu ý tưởng, mà vì kẹt ở bước tìm đồng đội
              trái ngành đáng tin cậy trước giờ đóng đơn.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-num ember">10×</div>
              <div className="stat-card__label">Nhanh hơn việc điền thủ công 12 trường hồ sơ cũ</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">95%</div>
              <div className="stat-card__label">Độ khớp bù trừ kỹ năng giữa Tech, Business &amp; Design</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">100%</div>
              <div className="stat-card__label">Đánh giá chéo ẩn danh cập nhật vào điểm Trust Score</div>
            </div>
            <div className="stat-card">
              <div className="stat-num">200+</div>
              <div className="stat-card__label">Cuộc thi Hackathon, Case &amp; Startup được gợi ý đúng tầm</div>
            </div>
          </div>

          <div className="pain-grid">
            <article className="surface-card pain-card">
              <span className="pain-card__num">01 / ZERO-FRICTION</span>
              <h3 className="pain-card__title">Xóa ma sát đầu vào</h3>
              <p className="pain-card__body">
                Thay vì bỏ dở giữa form 12 mục, chỉ cần thả CV PDF. AI tự động chuẩn hóa vai trò chính,
                radar năng lực và thẻ kỹ năng trong chưa đầy 10 giây.
              </p>
            </article>

            <article className="surface-card pain-card">
              <span className="pain-card__num">02 / COMPLEMENTARY</span>
              <h3 className="pain-card__title">Ghép bù trừ, không ghép trùng</h3>
              <p className="pain-card__body">
                Đội đã có 2 lập trình viên sẽ được đẩy ưu tiên ứng viên Business Analyst hoặc Designer —
                chấm dứt tình trạng 3 người cùng làm slide nhưng không ai dựng sản phẩm.
              </p>
            </article>

            <article className="surface-card pain-card">
              <span className="pain-card__num">03 / TRUST-BASED</span>
              <h3 className="pain-card__title">Loại bỏ nỗi sợ bùng kèo</h3>
              <p className="pain-card__body">
                Mọi Phi hành gia đều có điểm Trust Score và mức cam kết thời gian rõ ràng (Try-hard hay
                Trải nghiệm), nhìn thấy minh bạch trước khi bấm nút xin lên tàu.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 3: NUMBERED FLOW PICKER (from design.md picker)
          ========================================================= */}
      <section className="band band--night">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ marginBottom: '12px' }}>
                <span className="eyebrow__dot" />
                Kiến trúc trải nghiệm
              </span>
              <h2 className="heading-section">
                BỐN CHẶNG CỦA MỘT <span className="ember-italic">CHUYẾN BAY</span>
              </h2>
            </div>
            <p className="section-head__lede">
              Chọn từng chặng bên trái để xem chi tiết cơ chế hoạt động, hoặc bấm vào nút bên dưới để
              tương tác trực tiếp trên giao diện từng luồng.
            </p>
          </div>

          <div className="picker">
            {/* Left: Numbered Rows */}
            <div className="picker__list" role="tablist" aria-label="Danh sách 4 luồng sản phẩm">
              {FLOW_PICKER_ITEMS.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="picker__row"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    <span className="picker__num">{item.num}</span>
                    <span className="picker__title">{item.title}</span>
                    <span className="picker__tag">{item.tag}</span>
                  </button>
                );
              })}
            </div>

            {/* Right: Stage card with bone fact callout (inspired by design.md) */}
            <div className="picker__stage">
              <div className="picker__stage-head">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <span className="badge badge--ember">
                    CHẶNG {currentFlow.num} · {currentFlow.tag}
                  </span>
                  <h3 className="heading-card">{currentFlow.title}</h3>
                </div>

                <div className="picker__fact">
                  <div className="picker__fact-val">{currentFlow.metricValue}</div>
                  <div className="picker__fact-label">{currentFlow.metricLabel}</div>
                </div>
              </div>

              <p style={{ color: 'var(--bone-dim)', fontSize: '15.5px' }}>{currentFlow.summary}</p>

              <ul className="picker__bullets">
                {currentFlow.bullets.map((b) => (
                  <li key={b} className="picker__bullet">
                    <Check size={16} aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '14px' }}>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--bone-faint)' }}>
                  FRONTEND INTERACTIVE FLOW
                </span>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => onNavigate(currentFlow.id)}
                >
                  {currentFlow.cta}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BAND 4: QUICK ENTRY CARDS FOR EVERY FLOW (Coal band)
          ========================================================= */}
      <section className="band band--coal">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" style={{ marginBottom: '12px' }}>
                <span className="eyebrow__dot" />
                Trải nghiệm ngay
              </span>
              <h2 className="heading-section">
                SẴN SÀNG <span className="ember-italic">CẤT CÁNH?</span>
              </h2>
            </div>
            <p className="section-head__lede">
              Đi theo thứ tự từ Luồng 01 đến Luồng 04, hoặc nhảy thẳng vào màn hình bạn muốn kiểm thử.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '18px',
            }}
          >
            <button
              type="button"
              className="surface-card surface-card--interactive pain-card"
              style={{ textAlign: 'left' }}
              onClick={() => onNavigate('onboarding')}
            >
              <Sparkles size={20} className="ember" aria-hidden="true" />
              <h3 className="pain-card__title">01 · Nạp CV bằng AI</h3>
              <p className="pain-card__body">
                Thử kéo thả CV PDF hoặc chọn CV mẫu để xem tốc độ bóc tách kỹ năng.
              </p>
              <span className="mono ember" style={{ fontSize: '12px', marginTop: 'auto' }}>
                MỞ LUỒNG 01 →
              </span>
            </button>

            <button
              type="button"
              className="surface-card surface-card--interactive pain-card"
              style={{ textAlign: 'left' }}
              onClick={() => onNavigate('pass')}
            >
              <Compass size={20} className="ember" aria-hidden="true" />
              <h3 className="pain-card__title">02 · Thẻ Phi hành gia</h3>
              <p className="pain-card__body">
                Xem Astronaut Pass, biểu đồ Radar 5 trục và chỉnh sửa thông tin trực tiếp.
              </p>
              <span className="mono ember" style={{ fontSize: '12px', marginTop: 'auto' }}>
                MỞ LUỒNG 02 →
              </span>
            </button>

            <button
              type="button"
              className="surface-card surface-card--interactive pain-card"
              style={{ textAlign: 'left' }}
              onClick={() => onNavigate('match')}
            >
              <Users size={20} className="ember" aria-hidden="true" />
              <h3 className="pain-card__title">03 · Trạm Ghép đội</h3>
              <p className="pain-card__body">
                Lọc theo vai trò &amp; mục tiêu, xem ghế trống bù trừ và gửi yêu cầu xin lên tàu.
              </p>
              <span className="mono ember" style={{ fontSize: '12px', marginTop: 'auto' }}>
                MỞ LUỒNG 03 →
              </span>
            </button>

            <button
              type="button"
              className="surface-card surface-card--interactive pain-card"
              style={{ textAlign: 'left' }}
              onClick={() => onNavigate('review')}
            >
              <ShieldCheck size={20} className="ember" aria-hidden="true" />
              <h3 className="pain-card__title">04 · Đánh giá &amp; Uy tín</h3>
              <p className="pain-card__body">
                Chấm sao ẩn danh cho đồng đội sau cuộc thi và quan sát điểm Trust Score cập nhật.
              </p>
              <span className="mono ember" style={{ fontSize: '12px', marginTop: 'auto' }}>
                MỞ LUỒNG 04 →
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
