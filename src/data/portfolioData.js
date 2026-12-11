import { assetUrl } from '../utils/assetUrl';

export const NAV_ITEMS = [
  { to: '/', label: 'Trang chủ', icon: 'fas fa-home' },
  { to: '/about', label: 'Về tôi', icon: 'fas fa-user' },
  { to: '/projects', label: 'Dự án', icon: 'fas fa-project-diagram' },
  { to: '/activities', label: 'Hoạt động', icon: 'fas fa-running' },
  { to: '/contact', label: 'Liên hệ', icon: 'fas fa-envelope' },
];

export const PROFILE_INFO = {
  brand: 'ANNA',
  name: 'Huyền Diệu',
  fullName: 'Nguyễn Thị Huyền Diệu',
  role: 'Software Engineer Student',
  bio: 'Code like a girl, debug like a pro ✨',
  avatar: assetUrl('img/diu.png'),
  avatarFallback:
    'https://i.pinimg.com/564x/a6/58/32/a65832155622ac173337874f02b218fb.jpg',
  tags: ['Backend', 'Frontend', 'IoT'],
  email: 'nguyenthihuyendieu@email.com',
  footerEmail: 'contact@huyendieu.com',
  phone: '+84 123 456 789',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  locationShort: 'Ho Chi Minh City, VN',
  quote: '"The best way to predict the future is to create it."',
  socials: [
    { name: 'GitHub', icon: 'fab fa-github', href: '#' },
    { name: 'Facebook', icon: 'fab fa-facebook', href: '#' },
    { name: 'Email', icon: 'fas fa-envelope', href: 'mailto:contact@huyendieu.com' },
  ],
  footerSocials: [
    { name: 'Facebook', icon: 'fab fa-facebook-f', href: '#' },
    { name: 'Instagram', icon: 'fab fa-instagram', href: '#' },
    { name: 'GitHub', icon: 'fab fa-github', href: '#' },
    { name: 'LinkedIn', icon: 'fab fa-linkedin-in', href: '#' },
  ],
};

export const SIDEBAR_CATEGORIES = [
  { label: 'Lập trình Web', icon: 'fas fa-code', count: 13 },
  { label: 'IoT & Embed', icon: 'fas fa-microchip', count: 7 },
  { label: 'AI & Data', icon: 'fas fa-robot', count: 4 },
];

export const ACHIEVEMENTS = [
  'Giải Khuyến khích Olympic Tin học',
  'Học bổng sinh viên giỏi học kỳ 1',
];

export const HERO_SLIDES = [
  { src: assetUrl('img/cobe.jpg'), alt: 'Slide 1' },
  { src: assetUrl('img/mo.jpg'), alt: 'Slide 2' },
  { src: assetUrl('img/dau.jpg'), alt: 'Slide 3' },
];

export const PLAYLIST = [
  {
    title: 'Summer Vibes',
    artist: 'Artist One',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover:
      'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=300&auto=format&fit=crop',
  },
  {
    title: 'Piano Dream',
    artist: 'Pianist',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover:
      'https://images.unsplash.com/photo-1459749411177-287ce3276916?q=80&w=300&auto=format&fit=crop',
  },
  {
    title: 'Lofi Chill',
    artist: 'Beats Maker',
    src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover:
      'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=300&auto=format&fit=crop',
  },
];

export const LATEST_POST = {
  title: 'Tổng kết năm học 2024 - 2025',
  date: '12/01/2026',
  tag: 'Hồi ký',
  image: 'https://images.unsplash.com/photo-1499750310159-5298019773dd?w=300&q=80',
  excerpt:
    'Một năm đầy biến động với các dự án Java, C# và những đêm thức trắng chạy deadline...',
};

export const FEATURED_PROJECTS = [
  {
    title: 'Smart Greenhouse',
    description: 'Hệ thống nhà kính thông minh sử dụng ESP32-S3.',
    image:
      'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=500&auto=format&fit=crop&q=60',
    tags: ['IoT'],
  },
  {
    title: 'E-commerce Web',
    description: 'Web bán hàng React & .NET.',
    image:
      'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&auto=format&fit=crop&q=60',
    tags: ['React', '.NET'],
  },
];

export const TECH_STACK = [
  { icon: 'fab fa-js', title: 'JavaScript' },
  { icon: 'fab fa-react', title: 'React' },
  { icon: 'fab fa-python', title: 'Python' },
  { icon: 'fas fa-database', title: 'SQL Server' },
  { icon: 'fab fa-github', title: 'Git/GitHub' },
  { icon: 'fab fa-docker', title: 'Docker' },
  { icon: 'fab fa-windows', title: '.NET/C#' },
];

export const SKILLS = [
  { name: 'React Native / ReactJS', level: 90 },
  { name: 'JavaScript / HTML5 / CSS3', level: 95 },
  { name: 'C# / .NET & SQL Server', level: 80 },
  { name: 'IoT / ESP32 (C++)', level: 75 },
  { name: 'Python & AI Basics', level: 70 },
];

export const ABOUT_TIMELINE = [
  {
    date: 'Tháng 01/2026 - Hiện tại',
    title: 'Thực tập & Ứng tuyển Frontend/Mobile Dev',
    desc: 'Tập trung hoàn thiện CV, Portfolio và apply vào các vị trí thực tập sinh/fresher. Xây dựng các dự án demo lớn như App quản lý nhân sự FaceID.',
  },
  {
    date: 'Năm 2025',
    title: 'Phát triển chuyên sâu IoT & Web',
    desc: 'Thực hiện thành công dự án "Smart Greenhouse Ultimate" sử dụng ESP32-S3. Đồng thời hoàn thành E-commerce website với React và C#.',
  },
  {
    date: '2023 - 2024',
    title: 'Học tập tại Đại học',
    desc: 'Nắm vững các kiến thức nền tảng: Cấu trúc dữ liệu, OOP, Cơ sở dữ liệu. Bắt đầu tiếp cận với lập trình Winform C# và Java.',
  },
];

export const ACTIVITIES_TIMELINE = [
  {
    date: 'Tháng 01/2026',
    title: 'Hoàn thành dự án AI Face Recognition',
    desc: 'Phát triển hệ thống chấm công tự động sử dụng Python và OpenCV, tích hợp Dashboard quản lý nhân sự.',
  },
  {
    date: 'Tháng 12/2025',
    title: 'Thực tập sinh Frontend Developer',
    desc: 'Làm việc với React Native để xây dựng ứng dụng di động cho doanh nghiệp.',
  },
  {
    date: 'Tháng 10/2025',
    title: 'Nghiên cứu IoT - Smart Greenhouse',
    desc: 'Thiết kế hệ thống nhà kính thông minh dùng ESP32, đo độ ẩm đất và điều khiển máy bơm tự động qua Web.',
  },
  {
    date: 'Năm 2024',
    title: 'Bắt đầu hành trình Software Engineer',
    desc: 'Học những dòng code đầu tiên về C#, Java và xây dựng tư duy lập trình căn bản.',
  },
];

export const PROJECT_FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'web', label: 'Web Dev' },
  { key: 'mobile', label: 'Mobile App' },
  { key: 'iot', label: 'IoT / Embed' },
  { key: 'ai', label: 'AI / Data' },
];
