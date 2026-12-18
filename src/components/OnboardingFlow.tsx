import { useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Sparkles,
  Sprout,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_PROFILE,
  ROLE_OPTIONS,
  ROLE_PRESET_PROFILES,
  type AstronautProfile,
  type CommitmentType,
  type GoalType,
} from '../data/mockData';

interface OnboardingFlowProps {
  profile: AstronautProfile;
  onComplete: (nextProfile: AstronautProfile) => void;
}

const PARSE_STEPS = [
  'Đang đọc cấu trúc văn bản từ CV PDF...',
  'Chuẩn hóa 14 kỹ năng cốt lõi & trục Radar...',
  'Định vị vai trò bù trừ & khởi tạo Astronaut Pass...',
];

export function OnboardingFlow({ profile, onComplete }: OnboardingFlowProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fileName, setFileName] = useState<string>(profile.cvFileName);
  const [isDragging, setIsDragging] = useState(false);
  const [goal, setGoal] = useState<GoalType>(profile.goal);
  const [commitment, setCommitment] = useState<CommitmentType>(profile.commitment);
  const [selectedRoles, setSelectedRoles] = useState<string[]>(profile.roles);

  const [showQuickQuiz, setShowQuickQuiz] = useState(false);
  const [quizName, setQuizName] = useState(profile.name);
  const [quizSchool, setQuizSchool] = useState(profile.school);
  const [quizHighlight, setQuizHighlight] = useState(
    'Từng làm trưởng nhóm bài tập lớn & thuyết trình giải Case kinh doanh'
  );

  const [analyzing, setAnalyzing] = useState(false);
  const [parseStepIndex, setParseStepIndex] = useState(0);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setShowQuickQuiz(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setFileName(file.name);
      setShowQuickQuiz(false);
    }
  };

  const toggleRole = (roleId: string) => {
    setSelectedRoles((prev) =>
      prev.includes(roleId)
        ? prev.length > 1
          ? prev.filter((id) => id !== roleId)
          : prev
        : [...prev, roleId]
    );
  };

  const runAnalysis = () => {
    if (analyzing) return;
    setAnalyzing(true);
    setParseStepIndex(0);

    window.setTimeout(() => setParseStepIndex(1), 420);
    window.setTimeout(() => setParseStepIndex(2), 860);
    window.setTimeout(() => {
      const primaryKey = selectedRoles[0] ?? 'ba';
      const preset = ROLE_PRESET_PROFILES[primaryKey];
      const cleanedName = (showQuickQuiz && quizName.trim() ? quizName.trim() : profile.name);
      const parts = cleanedName.split(/\s+/);
      const initials =
        parts.length >= 2
          ? `${parts[parts.length - 2][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
          : cleanedName.slice(0, 2).toUpperCase();

      const nextProfile: AstronautProfile = {
        ...DEFAULT_PROFILE,
        ...preset,
        name: cleanedName,
        initials,
        school: showQuickQuiz && quizSchool.trim() ? quizSchool.trim() : profile.school,
        goal,
        commitment,
        roles: selectedRoles,
        cvFileName: showQuickQuiz ? 'HoSoNhanh_3CauHoi.json' : fileName || 'NguyenMinhDuc_CV.pdf',
        trustScore: profile.trustScore,
      };

      setAnalyzing(false);
      onComplete(nextProfile);
    }, 1350);
  };

  return (
    <div>
      {/* Page Opener */}
      <section className="page-opener">
        <div className="container">
          <div className="stepper" aria-label="Tiến độ khởi tạo hồ sơ">
            <span className="stepper__dot stepper__dot--active">1</span>
            <span className="stepper__bar" aria-hidden="true">
              <span className="stepper__bar-fill" style={{ width: analyzing ? '100%' : '45%' }} />
            </span>
            <span className="stepper__dot">2</span>
            <span style={{ fontSize: '13px', color: 'var(--bone-dim)', marginInlineStart: '4px' }}>
              Bước 1/2: Khởi tạo Thẻ Phi hành gia (Astronaut Pass)
            </span>
          </div>

          <div className="page-opener__grid">
            <h1 className="display-page">
              BẮT ĐẦU VỚI <span className="ember">1-CLICK AI</span> ONBOARDING
            </h1>
            <p className="page-opener__lede">
              Tải lên 1 file CV duy nhất để hệ thống tự động bóc tách kỹ năng, xác định điểm mạnh và
              gợi ý đồng đội bù trừ trong 10 giây — không còn form 12 mục rườm rà.
            </p>
          </div>
        </div>
      </section>

      {/* Main Onboarding Workspace */}
      <section className="flow-workspace">
        <div className="container">
          <div className="onboarding-grid">
            {/* Left Panel: CV Dropzone + Quick 3-Question alternative */}
            <div className="surface-card panel">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div>
                  <span className="eyebrow">
                    <span className="eyebrow__dot" />
                    Nguồn dữ liệu hồ sơ
                  </span>
                  <h2 className="heading-card" style={{ marginTop: '6px' }}>
                    Nạp CV của bạn
                  </h2>
                </div>
                <span className="badge badge--neutral mono">PDF · MAX 5MB</span>
              </div>

              <div
                className={`dropzone ${isDragging ? 'dropzone--drag' : ''} ${
                  fileName && !showQuickQuiz ? 'dropzone--filled' : ''
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  id="cv-file-upload"
                  onChange={handleFileChange}
                />

                <div className="dropzone__icon" aria-hidden="true">
                  {fileName && !showQuickQuiz ? <FileText size={26} /> : <Upload size={26} />}
                </div>

                {fileName && !showQuickQuiz ? (
                  <>
                    <div className="dropzone__title">{fileName}</div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '13px',
                        color: 'var(--signal-ok)',
                      }}
                    >
                      <CheckCircle2 size={15} aria-hidden="true" />
                      <span>Sẵn sàng bóc tách kỹ năng bằng AI · Tiếng Việt &amp; Tiếng Anh</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="dropzone__title">Kéo thả CV của bạn vào đây</div>
                    <div className="dropzone__hint">
                      Hỗ trợ CV tiếng Việt &amp; tiếng Anh · Bóc tách chuẩn xác thành JSON kỹ năng
                    </div>
                  </>
                )}

                <div className="dropzone__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Tải lên CV từ máy tính
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => {
                      setFileName('NguyenMinhDuc_CV.pdf');
                      setShowQuickQuiz(false);
                    }}
                  >
                    Dùng CV mẫu HUST
                  </button>
                </div>
              </div>

              {/* No-CV Fast Path */}
              <div className="no-cv-box">
                <div>
                  <div style={{ fontWeight: 600, fontSize: '14.5px' }}>Bạn chưa có CV?</div>
                  <div style={{ fontSize: '13px', color: 'var(--bone-dim)' }}>
                    Dành cho HS THPT &amp; Sinh viên năm 1 — chỉ mất 30 giây trả lời nhanh.
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn--subtle btn--sm"
                  aria-expanded={showQuickQuiz}
                  onClick={() => setShowQuickQuiz((prev) => !prev)}
                >
                  {showQuickQuiz ? 'Đóng nhập nhanh' : 'Nhập nhanh 3 câu hỏi'}
                </button>
              </div>

              {showQuickQuiz && (
                <div className="quick-quiz">
                  <span className="badge badge--ember" style={{ width: 'fit-content' }}>
                    Chế độ không cần CV
                  </span>
                  <div className="field">
                    <label htmlFor="quiz-name" className="field__label">
                      1. Họ và tên của bạn
                    </label>
                    <input
                      id="quiz-name"
                      type="text"
                      className="field__input"
                      value={quizName}
                      onChange={(e) => setQuizName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="quiz-school" className="field__label">
                      2. Trường đang theo học
                    </label>
                    <input
                      id="quiz-school"
                      type="text"
                      className="field__input"
                      value={quizSchool}
                      onChange={(e) => setQuizSchool(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="quiz-highlight" className="field__label">
                      3. Thế mạnh hoặc hoạt động bạn tự tin nhất
                    </label>
                    <input
                      id="quiz-highlight"
                      type="text"
                      className="field__input"
                      value={quizHighlight}
                      onChange={(e) => setQuizHighlight(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Panel: Goal, Time Commitment, Role Interests */}
            <div className="surface-card panel">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow__dot" />
                  Định chuẩn kỳ vọng
                </span>
                <h2 className="heading-card" style={{ marginTop: '6px' }}>
                  Mục tiêu &amp; Quỹ thời gian
                </h2>
              </div>

              {/* Goal Choice */}
              <div className="field">
                <span className="field__label">Mục tiêu tham gia</span>
                <div className="choice-grid choice-grid--2" role="group" aria-label="Chọn mục tiêu">
                  <button
                    type="button"
                    className="choice-tile"
                    aria-pressed={goal === 'try-hard'}
                    onClick={() => setGoal('try-hard')}
                  >
                    <span className="choice-tile__title">
                      <Flame size={15} className="ember" aria-hidden="true" />
                      Try-hard lấy giải
                    </span>
                    <span className="choice-tile__sub">Cạnh tranh cao · Kỷ luật tiến độ</span>
                  </button>

                  <button
                    type="button"
                    className="choice-tile"
                    aria-pressed={goal === 'explore'}
                    onClick={() => setGoal('explore')}
                  >
                    <span className="choice-tile__title">
                      <Sprout size={15} style={{ color: 'var(--signal-ok)' }} aria-hidden="true" />
                      Trải nghiệm &amp; Học hỏi
                    </span>
                    <span className="choice-tile__sub">Cọ xát thực tế · Nâng đẹp CV</span>
                  </button>
                </div>
              </div>

              {/* Time Commitment */}
              <div className="field">
                <span className="field__label">Mức cam kết quỹ thời gian</span>
                <div className="choice-grid choice-grid--2" role="group" aria-label="Chọn quỹ thời gian">
                  <button
                    type="button"
                    className="choice-tile"
                    aria-pressed={commitment === 'lt5'}
                    onClick={() => setCommitment('lt5')}
                  >
                    <span className="choice-tile__title">
                      <Clock size={14} aria-hidden="true" />
                      &lt; 5h / tuần
                    </span>
                    <span className="choice-tile__sub">Tham gia nhẹ nhàng</span>
                  </button>

                  <button
                    type="button"
                    className="choice-tile"
                    aria-pressed={commitment === '5-10'}
                    onClick={() => setCommitment('5-10')}
                  >
                    <span className="choice-tile__title">
                      <Clock size={14} aria-hidden="true" />
                      5 – 10h / tuần
                    </span>
                    <span className="choice-tile__sub">Cam kết vừa phải</span>
                  </button>

                  <button
                    type="button"
                    className="choice-tile"
                    style={{ gridColumn: '1 / -1' }}
                    aria-pressed={commitment === 'gt10'}
                    onClick={() => setCommitment('gt10')}
                  >
                    <span className="choice-tile__title">
                      <Flame size={14} className="ember" aria-hidden="true" />
                      &gt; 10h / tuần
                    </span>
                    <span className="choice-tile__sub">Quyết tâm cao · Sẵn sàng chạy sprint sát deadline</span>
                  </button>
                </div>
              </div>

              {/* Primary Role Interest */}
              <div className="field">
                <span className="field__label">Vai trò ưu tiên (Primary Role Interest)</span>
                <div className="role-checklist">
                  {ROLE_OPTIONS.map((role) => {
                    const checked = selectedRoles.includes(role.id);
                    return (
                      <label key={role.id} className="role-option">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRole(role.id)}
                        />
                        <span>{role.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Action Bar */}
          <div className="onboarding-cta-bar">
            {analyzing ? (
              <div className="parsing-bar" role="status" aria-live="polite">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '13.5px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={15} className="ember" aria-hidden="true" />
                    {PARSE_STEPS[parseStepIndex]}
                  </span>
                  <span className="mono ember">
                    {Math.round(((parseStepIndex + 1) / PARSE_STEPS.length) * 100)}%
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${((parseStepIndex + 1) / PARSE_STEPS.length) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={runAnalysis}
              >
                <Sparkles size={18} aria-hidden="true" />
                Bắt đầu phân tích bằng AI
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            )}

            <span style={{ fontSize: '12.5px', color: 'var(--bone-faint)' }}>
              Dữ liệu CV chỉ dùng để trích xuất kỹ năng cho hồ sơ ghép đội của bạn.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
