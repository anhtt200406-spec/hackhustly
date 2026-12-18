import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { FlowId } from '../data/mockData';

interface FooterProps {
  onNavigate: (flow: FlowId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          {/* Column 1: Newsletter with underline field (per design.md) */}
          <div>
            <span className="eyebrow">
              <span className="eyebrow__dot" />
              Bản tin nhiệm vụ tuần
            </span>
            <p style={{ color: 'var(--bone-dim)', fontSize: '14.5px', marginTop: '12px', maxWidth: '340px' }}>
              Nhận danh sách cuộc thi Hackathon &amp; Case Competition mới nhất cùng các Phi thuyền đang mở
              ghế trống phù hợp hồ sơ của bạn.
            </p>

            {subscribed ? (
              <div
                style={{
                  marginTop: '18px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: 'var(--signal-ok)',
                  fontSize: '14px',
                }}
              >
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>Đã đăng ký nhận thông báo nhiệm vụ mới.</span>
              </div>
            ) : (
              <form className="footer-newsletter" onSubmit={handleSubscribe}>
                <div className="field" style={{ flex: 1 }}>
                  <label htmlFor="footer-email" className="field__label">
                    Email sinh viên (.edu.vn)
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    className="field__input"
                    placeholder="minhduc@sis.hust.edu.vn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn--primary btn--sm" aria-label="Đăng ký bản tin">
                  Gửi
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Column 2: Luồng sản phẩm */}
          <div>
            <div className="footer-col__title">Luồng trải nghiệm</div>
            <ul className="footer-col__list">
              <li>
                <button type="button" onClick={() => onNavigate('onboarding')}>
                  01 · 1-Click AI Onboarding
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('pass')}>
                  02 · Thẻ Phi hành gia
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('match')}>
                  03 · Ghép đội Bù trừ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('review')}>
                  04 · Đánh giá &amp; Trust Score
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Hệ sinh thái */}
          <div>
            <div className="footer-col__title">Hệ sinh thái</div>
            <ul className="footer-col__list">
              <li>
                <button type="button" onClick={() => onNavigate('match')}>
                  HACK@HUSTLY 2026
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('organizer')}>
                  Cổng Ban Tổ Chức (BTC)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('pass')}>
                  Tiêu chuẩn Trust Score
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Trạm điều phối */}
          <div>
            <div className="footer-col__title">Trạm điều phối</div>
            <ul className="footer-col__list">
              <li>Hà Nội · Đại học Bách Khoa (HUST)</li>
              <li>Hỗ trợ 24/7 mùa Hackathon</li>
              <li className="mono" style={{ fontSize: '13px', color: 'var(--bone-faint)' }}>
                crew@hustlyspace.com
              </li>
            </ul>
          </div>
        </div>

        {/* Giant italic wordmark in --slab-up (from design.md) */}
        <div className="footer-watermark" aria-hidden="true">
          HUSTLYSPACE
        </div>

        <div className="footer-fine">
          <span>© 2026 Hustlyspace · Trạm điều phối Phi hành đoàn thông minh</span>
          <span className="mono">UI/UX FRONTEND PROTOTYPE · DARK SPACE EDITION</span>
        </div>
      </div>
    </footer>
  );
}
