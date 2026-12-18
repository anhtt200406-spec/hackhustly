export type FlowId = 'landing' | 'onboarding' | 'pass' | 'match' | 'review' | 'organizer';

export type GoalType = 'try-hard' | 'explore';
export type CommitmentType = 'lt5' | '5-10' | 'gt10';

export interface SkillMetric {
  axis: string;
  shortLabel: string;
  score: number; // 0-10
}

export interface AstronautProfile {
  passId: string;
  name: string;
  initials: string;
  primaryRole: string;
  school: string;
  goal: GoalType;
  commitment: CommitmentType;
  roles: string[];
  trustScore: number;
  trustRank: string;
  cvFileName: string;
  standardizedCount: number;
  skills: SkillMetric[];
  hashtags: string[];
  verifications: { label: string; sub: string; verified: boolean }[];
  aiSummary: string;
  aiGap: string;
  aiSuggestion: string;
}

export interface Competition {
  id: string;
  title: string;
  category: string;
  matchPercent: number;
  deadline: string;
  prize: string;
  format: string;
  aiNote: string;
  neededRoles: string[];
  organizer: string;
  registeredCrews: number;
  description: string;
}

export interface CrewMember {
  name: string;
  initials: string;
  role: string;
  accentTone: 'stone' | 'ember' | 'gold' | 'sage';
}

export interface Crew {
  id: string;
  code: string;
  name: string;
  competitionId: string;
  competitionName: string;
  matchPercent: number;
  goal: GoalType;
  goalLabel: string;
  trustScore: number;
  maxSeats: number;
  members: CrewMember[];
  openSeatRole: string;
  openSeatRoleKey: string;
  openSeatHint: string;
  aiReason: string;
  status: 'open' | 'completed';
  completionDate?: string;
}

export interface PeerReviewDraft {
  id: string;
  name: string;
  initials: string;
  role: string;
  deadlineScore: number;
  contributionScore: number;
  communicationScore: number;
  tags: string[];
  reviewText: string;
}

export const ROLE_OPTIONS = [
  { id: 'ba', label: 'Business Analyst / Case Solver' },
  { id: 'tech', label: 'Software Engineer / Tech' },
  { id: 'product', label: 'Product Lead / Pitcher' },
  { id: 'design', label: 'UI/UX Designer' },
  { id: 'data', label: 'Data Analyst' },
] as const;

export const PRAISE_TAGS = [
  'Gánh team',
  'Đúng giờ',
  'Chịu khó cày đêm',
  'Sáng tạo',
  'Lắng nghe',
  'Phản hồi nhanh',
] as const;

export const DEFAULT_PROFILE: AstronautProfile = {
  passId: '#04219',
  name: 'Nguyễn Minh Đức',
  initials: 'MĐ',
  primaryRole: 'Business Analyst / Product Lead',
  school: 'Đại học Bách Khoa Hà Nội (HUST)',
  goal: 'try-hard',
  commitment: 'gt10',
  roles: ['ba', 'product'],
  trustScore: 98,
  trustRank: 'Hạng Vàng',
  cvFileName: 'NguyenMinhDuc_CV.pdf',
  standardizedCount: 14,
  skills: [
    { axis: 'Business Case', shortLabel: 'Business Case', score: 9.2 },
    { axis: 'Data Analysis', shortLabel: 'Data Analysis', score: 8.5 },
    { axis: 'Presentation & Pitching', shortLabel: 'Pitching', score: 9.0 },
    { axis: 'UI/UX Design', shortLabel: 'UI/UX Design', score: 6.5 },
    { axis: 'Software Coding', shortLabel: 'Software Coding', score: 4.2 },
  ],
  hashtags: [
    '#Market_Research',
    '#Financial_Modeling',
    '#Product_Strategy',
    '#SQL_Basics',
    '#Pitch_Deck',
    '#Scrum_Agile',
    '#Problem_Solving',
  ],
  verifications: [
    { label: 'Email .edu.vn', sub: 'Đã xác thực', verified: true },
    { label: 'LinkedIn', sub: 'Đã liên kết', verified: true },
    { label: 'GitHub', sub: 'Đã kết nối', verified: true },
    { label: 'Phản hồi nhanh', sub: '< 2 giờ', verified: true },
  ],
  aiSummary:
    'Minh Đức có thế mạnh vượt trội về phân tích bài toán kinh doanh (Case Solving), nghiên cứu thị trường và thiết kế chiến lược sản phẩm.',
  aiGap: 'Cần đồng đội mạnh về Tech / Code (Frontend & Backend) để hoàn thiện bản demo kỹ thuật.',
  aiSuggestion: 'Ưu tiên ghép vào các phi thuyền đang thiếu ghế BA / Product Owner ở các cuộc thi Tech & AI.',
};

export const ROLE_PRESET_PROFILES: Record<string, Partial<AstronautProfile>> = {
  tech: {
    primaryRole: 'Fullstack Engineer / AI Builder',
    skills: [
      { axis: 'Business Case', shortLabel: 'Business Case', score: 5.4 },
      { axis: 'Data Analysis', shortLabel: 'Data Analysis', score: 7.8 },
      { axis: 'Presentation & Pitching', shortLabel: 'Pitching', score: 6.1 },
      { axis: 'UI/UX Design', shortLabel: 'UI/UX Design', score: 6.8 },
      { axis: 'Software Coding', shortLabel: 'Software Coding', score: 9.4 },
    ],
    hashtags: [
      '#React_TypeScript',
      '#Python_FastAPI',
      '#LLM_Agents',
      '#System_Design',
      '#PostgreSQL',
      '#Rapid_Prototyping',
    ],
    aiSummary:
      'Thế mạnh nổi bật ở tốc độ dựng nguyên mẫu (rapid prototyping), kiến trúc hệ thống và tích hợp AI API trong thời gian ngắn.',
    aiGap: 'Cần đồng đội mạnh về Business Case, nghiên cứu người dùng và thuyết trình gọi vốn.',
    aiSuggestion: 'Ưu tiên ghép với các đội đang thiếu Tech Lead hoặc Frontend/Backend Builder.',
  },
  design: {
    primaryRole: 'Product Designer / UI-UX Lead',
    skills: [
      { axis: 'Business Case', shortLabel: 'Business Case', score: 7.4 },
      { axis: 'Data Analysis', shortLabel: 'Data Analysis', score: 6.2 },
      { axis: 'Presentation & Pitching', shortLabel: 'Pitching', score: 8.6 },
      { axis: 'UI/UX Design', shortLabel: 'UI/UX Design', score: 9.5 },
      { axis: 'Software Coding', shortLabel: 'Software Coding', score: 5.0 },
    ],
    hashtags: [
      '#Figma_Systems',
      '#User_Research',
      '#Interactive_Prototype',
      '#Storytelling',
      '#Design_Sprint',
      '#Usability_Testing',
    ],
    aiSummary:
      'Khả năng biến bài toán phức tạp thành trải nghiệm mượt mà, trực quan cùng bộ slide pitching có độ hoàn thiện cao.',
    aiGap: 'Cần bổ trợ lập trình viên hiện thực hóa giao diện và chuyên gia mô hình tài chính.',
    aiSuggestion: 'Ưu tiên các đội Hackathon đã có 2 lập trình viên nhưng thiếu Product Designer.',
  },
};

export const COMPETITIONS: Competition[] = [
  {
    id: 'hack-hustly-2026',
    title: 'HACK@HUSTLY 2026',
    category: 'Tech & AI',
    matchPercent: 96,
    deadline: '19/12',
    prize: '120 triệu VNĐ',
    format: '48 giờ · Hybrid (HUST)',
    aiNote: 'Cần Business Analyst giải Case AI & thiết kế chiến lược GTM',
    neededRoles: ['ba', 'product', 'tech'],
    organizer: 'Hustlyspace × HUST Innovation Hub',
    registeredCrews: 48,
    description:
      'Cuộc thi xây dựng sản phẩm công nghệ ứng dụng AI giải quyết bài toán thực tế cho sinh viên và doanh nghiệp trẻ. Yêu cầu kết hợp bài bản giữa phân tích thị trường và nguyên mẫu chạy được.',
  },
  {
    id: 'hust-innovation-2026',
    title: 'HUST Innovation Challenge',
    category: 'Startup Tech',
    matchPercent: 91,
    deadline: '25/12',
    prize: '80 triệu VNĐ',
    format: '3 tuần · Pitching trực tiếp',
    aiNote: 'Phù hợp thế mạnh Product Strategy & Financial Modeling của bạn',
    neededRoles: ['ba', 'product', 'design'],
    organizer: 'CLB Khởi nghiệp Bách Khoa',
    registeredCrews: 62,
    description:
      'Sân chơi thương mại hóa công nghệ dành cho sinh viên đa ngành tại Hà Nội, chú trọng tính khả thi kinh doanh và kiểm chứng khách hàng thật.',
  },
  {
    id: 'vn-fintech-case',
    title: 'Vietnam FinTech Case 2026',
    category: 'FinTech & Data',
    matchPercent: 88,
    deadline: '04/01',
    prize: '65 triệu VNĐ',
    format: '2 vòng · Online & Chung kết',
    aiNote: 'Tận dụng điểm Data Analysis (8.5) và khả năng Pitching (9.0)',
    neededRoles: ['ba', 'data', 'product'],
    organizer: 'Hiệp hội FinTech Sinh viên',
    registeredCrews: 39,
    description:
      'Giải bài toán tăng trưởng người dùng và quản trị rủi ro tín dụng số với bộ dữ liệu thực tế từ ngân hàng đối tác.',
  },
];

export const CREWS: Crew[] = [
  {
    id: 'crew-08',
    code: 'Crew #08',
    name: 'CodeCrafters',
    competitionId: 'hack-hustly-2026',
    competitionName: 'HACK@HUSTLY 2026',
    matchPercent: 95,
    goal: 'try-hard',
    goalLabel: 'Try-hard lấy giải',
    trustScore: 98,
    maxSeats: 3,
    members: [
      { name: 'Trần Anh Quân', initials: 'AQ', role: 'Tech Lead (Backend)', accentTone: 'ember' },
      { name: 'Nguyễn Minh Hải', initials: 'MH', role: 'Frontend Dev', accentTone: 'stone' },
    ],
    openSeatRole: 'Business Analyst / Product Lead',
    openSeatRoleKey: 'ba',
    openSeatHint: 'Lấp đầy khoảng trống · Khớp 96% với hồ sơ của bạn',
    aiReason: 'Đội đã có 2 lập trình viên cứng tay, cần tư duy sản phẩm & giải Case để hoàn thiện bài thi.',
    status: 'open',
  },
  {
    id: 'crew-14',
    code: 'Crew #14',
    name: 'TechTitans',
    competitionId: 'hack-hustly-2026',
    competitionName: 'HACK@HUSTLY 2026',
    matchPercent: 91,
    goal: 'try-hard',
    goalLabel: 'Try-hard lấy giải',
    trustScore: 94,
    maxSeats: 4,
    members: [
      { name: 'Phạm Hoàng Long', initials: 'HL', role: 'AI Engineer', accentTone: 'gold' },
      { name: 'Lê Thu Hà', initials: 'TH', role: 'UI/UX Designer', accentTone: 'sage' },
      { name: 'Đỗ Gia Bảo', initials: 'GB', role: 'Backend Dev', accentTone: 'stone' },
    ],
    openSeatRole: 'Business Analyst',
    openSeatRoleKey: 'ba',
    openSeatHint: 'Ghế cuối cùng · Ưu tiên người có kinh nghiệm Pitching',
    aiReason: 'Đội đã đủ Tech và Design, thiếu mảnh ghép phân tích thị trường & khung đánh giá tác động.',
    status: 'open',
  },
  {
    id: 'crew-21',
    code: 'Crew #21',
    name: 'OrbitLab',
    competitionId: 'hust-innovation-2026',
    competitionName: 'HUST Innovation Challenge',
    matchPercent: 87,
    goal: 'explore',
    goalLabel: 'Trải nghiệm & Học hỏi',
    trustScore: 92,
    maxSeats: 4,
    members: [
      { name: 'Vũ Khánh Linh', initials: 'KL', role: 'Data Analyst', accentTone: 'sage' },
      { name: 'Bùi Đức Anh', initials: 'ĐA', role: 'Fullstack Dev', accentTone: 'stone' },
    ],
    openSeatRole: 'Product Lead / Pitcher',
    openSeatRoleKey: 'product',
    openSeatHint: 'Phù hợp lịch 5–10h/tuần · Cam kết rõ ràng',
    aiReason: 'Nhóm cân bằng giữa dữ liệu và kỹ thuật, đang cần người dẫn dắt đề bài và điều phối tiến độ.',
    status: 'open',
  },
  {
    id: 'crew-05',
    code: 'Crew #05',
    name: 'Kepler Fin',
    competitionId: 'vn-fintech-case',
    competitionName: 'Vietnam FinTech Case 2026',
    matchPercent: 84,
    goal: 'try-hard',
    goalLabel: 'Try-hard lấy giải',
    trustScore: 96,
    maxSeats: 3,
    members: [
      { name: 'Hoàng Minh Châu', initials: 'MC', role: 'Financial Analyst', accentTone: 'gold' },
      { name: 'Ngô Tùng Lâm', initials: 'TL', role: 'Data Scientist', accentTone: 'ember' },
    ],
    openSeatRole: 'UI/UX Designer / Pitcher',
    openSeatRoleKey: 'design',
    openSeatHint: 'Cần người hệ thống hóa slide & prototype trực quan',
    aiReason: 'Đội mạnh định lượng và tài chính, cần thêm khả năng trực quan hóa giải pháp trước giám khảo.',
    status: 'open',
  },
];

export const INITIAL_PEER_REVIEWS: PeerReviewDraft[] = [
  {
    id: 'member-quan',
    name: 'Trần Anh Quân',
    initials: 'AQ',
    role: 'Technical Lead / Backend',
    deadlineScore: 5,
    contributionScore: 5,
    communicationScore: 5,
    tags: ['Gánh team', 'Đúng giờ', 'Chịu khó cày đêm'],
    reviewText: 'Quân code backend và API rất nhanh, hỗ trợ team liên tục đến sát giờ nộp, trách nhiệm 100%.',
  },
  {
    id: 'member-ha',
    name: 'Lê Thu Hà',
    initials: 'TH',
    role: 'UI/UX Designer',
    deadlineScore: 4,
    contributionScore: 5,
    communicationScore: 5,
    tags: ['Sáng tạo', 'Lắng nghe'],
    reviewText: 'Thiết kế UI rất rõ ràng và hợp concept, giao tiếp mượt mà dù deadline giai đoạn cuối hơi sát.',
  },
];

export const FLOW_PICKER_ITEMS: {
  id: FlowId;
  num: string;
  title: string;
  tag: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
  bullets: string[];
  cta: string;
}[] = [
  {
    id: 'onboarding',
    num: '01',
    title: '1-Click AI Onboarding',
    tag: 'Khởi tạo 10 giây',
    summary:
      'Thay thế form đăng ký 12 mục gây nản bằng 1 file CV PDF duy nhất. Chọn nhanh mục tiêu thi đấu và quỹ thời gian thực tế để hệ thống chuẩn hóa hồ sơ tự động.',
    metricLabel: 'Nhanh hơn nhập tay',
    metricValue: '10×',
    bullets: [
      'Kéo thả CV tiếng Việt / tiếng Anh hoặc trả lời nhanh 3 câu cho sinh viên năm nhất',
      'Khóa rõ kỳ vọng: Try-hard lấy giải hay Trải nghiệm & Học hỏi',
      'Chống lệch tần số cam kết ngay từ điểm chạm đầu tiên',
    ],
    cta: 'Trải nghiệm Luồng 01',
  },
  {
    id: 'pass',
    num: '02',
    title: 'Thẻ Phi hành gia & Radar AI',
    tag: 'Astronaut Pass',
    summary:
      'Chuyển hóa CV tĩnh thành Thẻ Phi hành gia có điểm uy tín, biểu đồ Radar 5 trục kỹ năng và nhận xét AI chỉ rõ mảnh ghép còn thiếu.',
    metricLabel: 'Chuẩn hóa từ CV',
    metricValue: '14 kỹ năng',
    bullets: [
      'Biểu đồ Radar trực quan hóa năng lực Business, Tech, Data, Design, Pitching',
      'Xác thực đa lớp: Email .edu.vn, LinkedIn, GitHub và tốc độ phản hồi',
      'Gợi ý trực diện vai trò bù trừ giúp bạn chọn đúng đội ngay lập tức',
    ],
    cta: 'Xem Thẻ Phi hành gia',
  },
  {
    id: 'match',
    num: '03',
    title: 'Ghép đội Bù trừ Thông minh',
    tag: 'Smart Crew Match',
    summary:
      'Không lọc từ khóa cứng. Hệ thống ưu tiên đội đang khuyết đúng vai trò của bạn (Open Seat), cùng mục tiêu cam kết và có Trust Score minh bạch.',
    metricLabel: 'Độ khớp bù trừ',
    metricValue: '95%',
    bullets: [
      'Công thức minh bạch: 40% Bù trừ kỹ năng · 35% Cùng mục tiêu · 25% Uy tín',
      'Hiển thị rõ thành viên hiện tại và Ghế trống đang tìm trong mỗi Phi thuyền',
      '1 nút Xin lên tàu hoặc Nhắn tin hỏi thăm ngay trên giao diện',
    ],
    cta: 'Vào trạm Ghép đội',
  },
  {
    id: 'review',
    num: '04',
    title: 'Uy tín & Đánh giá Ẩn danh',
    tag: 'Trust Score Loop',
    summary:
      'Sau mỗi cuộc thi, thành viên đánh giá chéo ẩn danh theo 3 tiêu chí cốt lõi. Điểm Trust Score tích lũy công bằng giúp loại bỏ nỗi lo "bùng kèo".',
    metricLabel: 'Giảm tỷ lệ bùng kèo',
    metricValue: '−78%',
    bullets: [
      'Chấm điểm Đúng deadline, Đóng góp thực tế và Giao tiếp hợp tác',
      'Thẻ khen ngợi nhanh giúp ghi nhận đồng đội tận tâm',
      'Chỉ công bố điểm sau khi tất cả thành viên hoàn tất để đảm bảo khách quan',
    ],
    cta: 'Mở mô phỏng Đánh giá',
  },
];
