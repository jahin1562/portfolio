/* ==========================================================
   APP FRONTEND SCRIPT (HIGH-PERFORMANCE OPTIMIZED + NODE SYNC)
   File: assets/js/app.js
========================================================== */

const appProfile = {
  name: 'Hasin Anjum Jahin',
  bio: 'Passionate Web Developer, Video Editor & Graphic Designer with 5+ years of experience building modern digital products, interactive web experiences, and high-converting creative media.',
  photo: 'assets/img/me.png'
};

const appBrands = [
  { name: "Bizzblaze", category: "Digital Agency", logo: "assets/img/c6.png", url: "https://bizzblaze.com/", maxWidth: "max-w-[100px]" },
  { name: "Keyframe", category: "Creative Media Agency", logo: "assets/img/c9.png", url: "https://www.facebook.com/keyframe.ae", maxWidth: "max-w-[100px]" },
  { name: "Gonokantho News", category: "National News Media", logo: "assets/img/c2.png", url: "https://www.gonokantho.com", maxWidth: "max-w-[100px]" },
  { name: "Raw Fashion World", category: "Clothing & Apparel", logo: "assets/img/c3.png", url: "https://www.facebook.com/rawfashionbdofficial", maxWidth: "max-w-[100px]" },
  { name: "Zynex-IT", category: "Digital Agency", logo: "assets/img/zynexit.png", url: "https://www.facebook.com/zynexitt", maxWidth: "max-w-[100px]" },
  { name: "Durlov Bazar", category: "Grocery Store", logo: "assets/img/durlov.png", url: "https://www.facebook.com/durlovbazar", maxWidth: "max-w-[100px]" },
  { name: "Sheefars", category: "E-Commerce & Retail", logo: "assets/img/c5.png", url: "https://www.facebook.com/sheefars", maxWidth: "max-w-[100px]" },
  { name: "London Fighters CC", category: "Sports Club", logo: "assets/img/c10.png", url: "https://www.facebook.com/LondonFightersCC", maxWidth: "max-w-[100px]" },
  { name: "Helpfor Deprived", category: "Non-Profit Foundation", logo: "assets/img/c7.png", url: "https://helpfordeprived.com/", maxWidth: "max-w-[100px]" },
  { name: "Best Quality Plumbing...", category: "Plumbing Service", logo: "assets/img/c11.png", url: "https://thebestqualityplumbing.com/", maxWidth: "max-w-[100px]" },
  { name: "Da Power Electric", category: "Electric Service", logo: "assets/img/c12.png", url: "https://dapowerelectric.com", maxWidth: "max-w-[100px]" },
  { name: "Aqua Dry Restoration...", category: "Restoration Services", logo: "assets/img/c13.png", url: "https://instagram.com/aquadrynj", maxWidth: "max-w-[100px]" },
  { name: "NWI Pressure Washing", category: "Cleaning Service", logo: "assets/img/c14.png", url: "https://nwipressurewashing.com", maxWidth: "max-w-[100px]" },
  { name: "Blast Off Sewer & Drain...", category: "Cleaning Service", logo: "assets/img/c15.png", url: "https://www.blastoffsewerservice.com", maxWidth: "max-w-[100px]" },
  { name: "Unique HomeCare Options", category: "In-Home Service", logo: "assets/img/c16.png", url: "https://www.uniquehomecareoptions.com/", maxWidth: "max-w-[100px]" },
  { name: "WTR Restoration", category: "Local Service", logo: "assets/img/c17.png", url: "https://wtrrestoration.com/", maxWidth: "max-w-[100px]" },
  { name: "DNA Duct Cleaning", category: "Air Conditioning Service", logo: "assets/img/c18.png", url: "https://dnaduct.com/", maxWidth: "max-w-[100px]" },
  { name: "Water Resto USA", category: "Air Conditioning Service", logo: "assets/img/c19.png", url: "https://waterrestousa.com/", maxWidth: "max-w-[100px]" },
  { name: "Robi Leather", category: "Leather Goods & Fashion", logo: "assets/img/c4.png", url: "https://www.facebook.com/robileather", maxWidth: "max-w-[100px]" },
  { name: "Prime Bazar", category: "E-Commerce Platform", logo: "assets/img/c8.png", url: "https://primeebazar.com/", maxWidth: "max-w-[100px]" }
];

const appSkills = [
  { name: "Web Development", level: 95, icon: "fa-code", color: "indigo" },
  { name: "UI/UX & Graphic Design", level: 90, icon: "fa-palette", color: "purple" },
  { name: "Video Production & Editing", level: 88, icon: "fa-video", color: "pink" },
  { name: "Digital Marketing & SEO", level: 85, icon: "fa-chart-line", color: "cyan" }
];

const appItems = [
  {
    id: "work-0",
    type: "work",
    category: "web-development",
    title: "Math Association of Bangla College (MABC Club)",
    company: "Bangla College",
    image: "assets/img/clintwork/mabc1.png",
    gallery: [
      "assets/img/clintwork/mabc1.png",
      "assets/img/clintwork/mabc2.png",
      "assets/img/clintwork/mabc3.png",
      "assets/img/clintwork/mabc4.png",
      "assets/img/clintwork/mabc5.png",
      "assets/img/clintwork/mabc6.png"
    ],
    video: "",
    link: "#",
    description: "Official interactive web platform built for the Math Association of Bangla College (MABC Club) under the Department of Mathematics. The platform is currently in the testing phase and not yet live to the public; it is planned for official public deployment in the near future.",
    featured: true
  },
  { id: "work-1", type: "work", category: "web-development", title: "Primebazar E-Commerce Platform", company: "Primebazar", image: "assets/img/clintwork/work1.png", gallery: ["assets/img/clintwork/work1.png"], video: "", link: "https://primeebazar.com/", description: "Dynamic e-commerce website built with WordPress and WooCommerce featuring responsive UI, product catalog, and streamlined checkout.", featured: true },
  { id: "work-2", type: "work", category: "web-development", title: "Durlovbazar E-Commerce Platform", company: "Durlovbazar", image: "assets/img/clintwork/work2.png", gallery: ["assets/img/clintwork/work2.png"], video: "", link: "https://durlovbazar.com/", description: "Full-featured online e-commerce marketplace developed with WordPress and WooCommerce, including order tracking, secure checkout, and responsive design.", featured: true },
  { id: "work-3", type: "work", category: "web-development", title: "Gyankunjo Academy Management & POS", company: "Gyankunjo Academy", image: "assets/img/clintwork/work3.jpg", gallery: ["assets/img/clintwork/work3.jpg"], video: "", link: "#", description: "Full-featured coaching management web application built with Laravel, featuring POS fee billing, student management, and attendance tracking.", featured: true },
  { id: "work-4", type: "work", category: "web-development", title: "London Fighters CC Official Website", company: "London Fighters CC", image: "assets/img/clintwork/work4.jpg", gallery: ["assets/img/clintwork/work4.jpg"], video: "", link: "https://www.facebook.com/LondonFightersCC", description: "Built a fully responsive sports team website using vanilla HTML, CSS, and modern JavaScript with match fixtures, team directory, and smooth UI animations.", featured: true },
  { id: "work-5", type: "work", category: "web-development", title: "Helpfor Deprived Foundation Portal", company: "Helpfor Deprived", image: "assets/img/clintwork/work5.png", gallery: ["assets/img/clintwork/work5.png"], video: "", link: "https://helpfordeprived.com/", description: "Developed a responsive non-profit foundation website using WordPress featuring donation collection workflows, campaign showcases, and volunteer registration.", featured: true },
  { id: "work-11", type: "work", category: "graphic-design", title: "Primebazar Brand Identity & Logo Design", company: "Primebazar", image: "assets/img/clintwork/workgd1.png", gallery: ["assets/img/clintwork/workgd1.png"], video: "", link: "https://www.facebook.com/pbazarbd", description: "Crafted a modern visual identity and vector brand logo for Primebazar using Adobe Illustrator, including color palettes and scalable brand assets.", featured: true },
  { id: "work-12", type: "work", category: "graphic-design", title: "Raw Fashion World Visual Identity & Logo", company: "Raw Fashion World", image: "assets/img/clintwork/workgd2.png", gallery: ["assets/img/clintwork/workgd2.png"], video: "", link: "https://www.facebook.com/rawfashionbdofficial", description: "Directed the creative brand identity and vector logo design for Raw Fashion World, crafted by agency designer Sakib under my art direction.", featured: true },
  { id: "work-13", type: "work", category: "graphic-design", title: "Sheefars Brand Logo Design", company: "Sheefars", image: "assets/img/clintwork/workgd3.png", gallery: ["assets/img/clintwork/workgd3.png"], video: "", link: "https://www.facebook.com/sheefars", description: "Designed the bespoke brand identity and premium vector logo for Sheefars, featuring modern aesthetics and scalable typography assets.", featured: true },
  { id: "work-14", type: "work", category: "graphic-design", title: "Robi Leather Visual Identity & Brand Logo", company: "Robi Leather", image: "assets/img/clintwork/workgd4.png", gallery: ["assets/img/clintwork/workgd4.png"], video: "", link: "https://www.facebook.com/robileather", description: "Directed the creative brand identity and vector logo design for Robi Leather, crafted by agency designer Sakib under my art direction.", featured: true },
  { id: "work-15", type: "work", category: "graphic-design", title: "Zynex IT Agency Brand Identity & Logo", company: "Zynex IT", image: "assets/img/clintwork/workgd5.png", gallery: ["assets/img/clintwork/workgd5.png"], video: "", link: "https://www.facebook.com/zynexitt/", description: "Crafted a modern tech-focused visual identity and vector brand logo for Zynex IT digital agency, featuring clean geometry and versatile digital branding assets.", featured: true },
  { id: "work-21", type: "work", category: "video-editing", title: "Robi Leather Promotional Ad Video", company: "Robi Leather (via Zynex-IT)", image: "assets/img/clintwork/thmb1.png", gallery: ["assets/img/clintwork/thmb1.png"], video: "https://www.facebook.com/robileather/videos/1299428967717010/", link: "https://www.facebook.com/robileather/videos/1299428967717010/", description: "Directed and produced a high-converting promotional ad video featuring model Ariyan Rashid for Robi Leather during my tenure as Head of Marketing at Zynex-IT, engineered to drive engagement and sales.", featured: true },
  { id: "work-22", type: "work", category: "video-editing", title: "Sheefars marketing Reels Video", company: "Sheefars", image: "assets/img/clintwork/thmb2.png", gallery: ["assets/img/clintwork/thmb2.png"], video: "https://www.facebook.com/reel/441593198981759", link: "https://www.facebook.com/reel/441593198981759", description: "Directed and produced a high-converting 9:16 vertical promotional ad reel featuring model Zidan for Sheefars during my tenure as Head of Marketing at Zynex-IT, engineered to drive social engagement and sales.", featured: true },
  { id: "work-31", type: "work", category: "digital-marketing", title: "E-Commerce Ad Campaign", company: "Prime Bazar", image: "assets/img/clintwork/workdm1.jpg", gallery: ["assets/img/clintwork/workdm1.jpg"], video: "", link: "https://primeebazar.com/", description: "Planned and executed an end-to-end performance marketing campaign for Prime Bazar, generating 390+ website purchases at $0.60 CPR with a 42% reduction in ad spend cost.", featured: true }
];

const appReviews = [
  { id: 'rev-1', name: 'Robi Leather Official', role: 'Founder & CEO', country: 'Bangladesh', rating: 5, platform: 'Direct Client', badgeColor: 'purple', initials: 'RL', review: 'Outstanding work on our e-commerce platform and visuals. Fast delivery, extreme attention to detail, and top-tier support!', featured: true },
  { id: 'rev-2', name: 'Sheefars Creative Team', role: 'Marketing Director', country: 'Bangladesh', rating: 5, platform: 'Facebook Business', badgeColor: 'indigo', initials: 'SF', review: 'The promotional video edits and social creative campaigns significantly scaled our conversion rate. Highly recommended professional!', featured: true },
  { id: 'rev-3', name: 'Jonopoth News Media', role: 'Chief Editor', country: 'Bangladesh', rating: 5, platform: 'Verified Partner', badgeColor: 'cyan', initials: 'JN', review: 'Built a reliable, super-fast news portal with smooth user experience. Communication and technical skills are fantastic.', featured: true },
  { id: 'rev-4', name: 'David Reynolds', role: 'E-commerce Founder', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'DR', review: 'Jahin delivered our promo video and motion graphics ahead of schedule. Truly a 5-star professional!', featured: true },
  { id: 'rev-5', name: 'Nafiz Howladar', role: 'Web Developer', country: 'Bangladesh', rating: 5, platform: 'Direct Client', badgeColor: 'purple', initials: 'NH', review: 'Jahin is a highly skilled and professional web developer. He understands complex requirements quickly, writes clean code, and makes the entire workflow super easy. Truly happy with the final result!', featured: true },
  { id: 'rev-6', name: 'yliriano24', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'YL', review: 'Great work. I love the video', featured: true },
  { id: 'rev-7', name: 'noahfry1111', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'NF', review: 'Did everything I asked', featured: true },
  { id: 'rev-8', name: 'josephapice', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'JA', review: 'Great work highly recommended. Thank you so much.', featured: true },
  { id: 'rev-9', name: 'adjusterben', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'AB', review: 'All good.', featured: false },
  { id: 'rev-10', name: 'amarisbaumgard', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'AB', review: 'thank you !', featured: false },
  { id: 'rev-11', name: 'ussempro', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'US', review: 'cool video', featured: false },
  { id: 'rev-12', name: 'corihunter', role: 'Repeat Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'CH', review: 'Very happy with the videos provided. He works efficiently and is very responsive. Easy to work with. Will definitely use his services again.', featured: true },
  { id: 'rev-13', name: 'corihunter', role: 'Repeat Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'CH', review: 'He is professional and courteous. Very quick to respond and efficient with editing. Easy to work with and does an excellent job. Highly recommend!', featured: true },
  { id: 'rev-14', name: 'corihunter', role: 'Repeat Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'CH', review: 'Hasinanjumjahin is very responsive and easy to work with. I would work with him again on other animated video projects.', featured: true },
  { id: 'rev-15', name: 'kashaddiahall', role: 'Client', country: 'United States', rating: 5, platform: 'Fiverr Order', badgeColor: 'emerald', initials: 'KH', review: 'Excellent job', featured: false }
];

function getItemThumbnail(item) {
  if (item.gallery && item.gallery.length > 0 && item.gallery[0].trim() !== '') return item.gallery[0];
  if (item.image && item.image.trim() !== '') return item.image;
  if (item.video) {
    const ytMatch = item.video.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([\w-]{11})/i);
    if (ytMatch && ytMatch[1]) return `https://img.youtube.com/vi/${ytMatch[1]}/hqdefault.jpg`;
  }
  return 'assets/img/clintwork/work1.png';
}

function getVideoEmbed(url, posterImg = '') {
  if (!url) return null;
  const ytMatch = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([\w-]{11})/i);
  if (ytMatch && ytMatch[1]) {
    const isShorts = url.includes('/shorts/');
    return `<div class="w-full flex items-center justify-center bg-black rounded-xl overflow-hidden py-2"><iframe loading="lazy" class="${isShorts ? 'w-[280px] sm:w-[340px] h-[500px] sm:h-[600px] aspect-[9/16]' : 'w-full aspect-video max-h-[70vh]'} rounded-lg border-0" src="https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=0&rel=0" allowfullscreen></iframe></div>`;
  }
  if (url.match(/\.(mp4|webm|ogg)$/i)) {
    return `<div class="w-full max-h-[75vh] flex items-center justify-center bg-black rounded-xl overflow-hidden py-1"><video class="w-auto h-auto max-h-[72vh] max-w-full rounded-lg object-contain" src="${url}" poster="${posterImg}" controls autoplay playsinline></video></div>`;
  }
  if (url.includes("facebook.com") || url.includes("fb.watch")) {
    const isReel = url.includes("/reel/") || url.includes("/reels/");
    const cleanFbUrl = encodeURIComponent(url.split('?')[0]);
    const cls = isReel ? "w-[280px] sm:w-[340px] h-[500px] sm:h-[600px] max-h-[75vh]" : "w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] max-h-[72vh] max-w-full";
    return `<div class="w-full flex items-center justify-center bg-black rounded-xl overflow-hidden py-2"><iframe loading="lazy" src="https://www.facebook.com/plugins/video.php?href=${cleanFbUrl}&show_text=0&autoplay=true&mute=0" class="${cls} border-0 rounded-lg shadow-2xl" scrolling="no" frameborder="0" allowfullscreen="true"></iframe></div>`;
  }
  return null;
}

function getMediaOverlay(item) {
  if (!item.video) return '';
  return `
    <div class="absolute inset-0 bg-slate-950/40 flex items-center justify-center transition-all group-hover:bg-slate-950/20">
      <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-lg shadow-indigo-600/50 group-hover:scale-110 transition-transform">
        <i class="fa-solid fa-play text-xs sm:text-sm ml-0.5"></i>
      </div>
    </div>
    <span class="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-slate-950/80 border border-slate-700/70 text-[9px] sm:text-[10px] font-bold text-pink-400 backdrop-blur-md flex items-center gap-1">
      <i class="fa-solid fa-video text-[8px] sm:text-[9px]"></i> Video
    </span>
  `;
}

let currentDemoFilter = 'all';
let currentWorkFilter = 'all';
let currentReviewsFilter = 'all';

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('menuIcon');
  if (menu) {
    menu.classList.toggle('hidden');
    if (icon) icon.className = menu.classList.contains('hidden') ? 'fa-solid fa-bars text-xl' : 'fa-solid fa-xmark text-xl';
  }
}

function getBadgeClass(color) {
  const colorMap = {
    emerald: "bg-emerald-950/80 border-emerald-800/50 text-emerald-400",
    indigo: "bg-indigo-950/80 border-indigo-800/50 text-indigo-400",
    cyan: "bg-cyan-950/80 border-cyan-800/50 text-cyan-400",
    purple: "bg-purple-950/80 border-purple-800/50 text-purple-400"
  };
  return colorMap[color] || "bg-indigo-950/80 border-indigo-800/50 text-indigo-400";
}

function formatCategory(cat) {
  switch (cat) {
    case 'web-development': return 'Web Development';
    case 'graphic-design': return 'Graphic Design';
    case 'video-editing': return 'Video Editing';
    case 'marketing':
    case 'digital-marketing': return 'Digital Marketing';
    default: return cat;
  }
}

function renderProfileInfo() {
  const nameEl = document.getElementById('hero-name');
  const bioEl = document.getElementById('hero-bio');
  const photoEl = document.getElementById('hero-photo');
  if (nameEl && appProfile.name) nameEl.textContent = appProfile.name;
  if (bioEl && appProfile.bio) bioEl.textContent = appProfile.bio;
  if (photoEl && appProfile.photo) photoEl.src = appProfile.photo;
}

function renderBrandSlider() {
  const track = document.getElementById('clients-slider-track') || document.getElementById('brand-slider-track');
  if (!track || appBrands.length === 0) return;
  const list = [...appBrands, ...appBrands, ...appBrands];
  track.innerHTML = list.map(brand => `
    <a href="${brand.url}" target="_blank" class="inline-flex flex-col items-center justify-center p-3 sm:p-4 min-w-[110px] sm:min-w-[130px] rounded-2xl glass-card border border-slate-800 text-slate-400 font-semibold text-xs group hover:border-emerald-500/50 transition-all shrink-0">
      <div class="h-7 sm:h-9 w-full flex items-center justify-center mb-1.5 sm:mb-2">
        <img src="${brand.logo}" alt="${brand.name}" loading="lazy" onerror="this.onerror=null; this.src='assets/img/c6.png'" class="max-h-full max-w-[95px] sm:max-w-[110px] w-auto object-contain brightness-90 group-hover:brightness-110 transition-all" />
      </div>
      <span class="text-white font-medium text-[10px] sm:text-xs truncate ${brand.maxWidth || 'max-w-[95px]'} text-center">${brand.name}</span>
    </a>
  `).join('');
}

function renderAllClientsGrid() {
  const container = document.getElementById('all-clients-grid');
  if (!container) return;
  const countBadge = document.getElementById('clients-count-badge');
  const searchTerm = (document.getElementById('client-search-input')?.value || '').toLowerCase();
  let items = appBrands;
  if (searchTerm) {
    items = items.filter(b => b.name.toLowerCase().includes(searchTerm) || (b.category && b.category.toLowerCase().includes(searchTerm)));
  }
  if (countBadge) countBadge.textContent = items.length;
  if (items.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-500 py-16 text-sm">No clients found matching your search.</p>`;
    return;
  }
  container.innerHTML = items.map(brand => `
    <div class="glass-card glass-card-hover p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-800/80 hover:border-emerald-500/40 flex flex-col justify-between items-center text-center group relative overflow-hidden transition-all duration-300">
      <div class="w-full flex items-center justify-between gap-2 mb-3 sm:mb-4 relative z-10">
        <span class="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2.5 py-0.5 rounded-full">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Partner
        </span>
        <i class="fa-solid fa-shield-check text-slate-500 text-xs group-hover:text-emerald-400 transition-colors"></i>
      </div>
      <div class="h-16 sm:h-20 w-full flex items-center justify-center my-2 sm:my-3 relative z-10">
        <img src="${brand.logo}" alt="${brand.name}" loading="lazy" onerror="this.onerror=null; this.src='assets/img/c6.png'" class="max-h-full max-w-[130px] sm:max-w-[150px] w-auto object-contain brightness-95 group-hover:brightness-110 group-hover:scale-105 transition-all duration-300" />
      </div>
      <div class="space-y-1 mb-4 sm:mb-5 w-full relative z-10 pt-2 border-t border-slate-800/50">
        <h3 class="font-bold text-white text-sm sm:text-lg group-hover:text-emerald-400 transition-colors truncate">${brand.name}</h3>
        <p class="text-slate-400 text-[11px] sm:text-xs font-medium truncate">${brand.category || 'Verified Business'}</p>
      </div>
      <a href="${brand.url}" target="_blank" class="w-full py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl bg-slate-900/90 hover:bg-emerald-600 border border-slate-800 hover:border-emerald-500 text-slate-300 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 relative z-10">
        <span>Visit Platform</span>
        <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
      </a>
    </div>
  `).join('');
}

function searchClients() { renderAllClientsGrid(); }

function renderHomePortfolioSlider() {
  const track = document.getElementById('home-portfolio-slider-track');
  if (!track) return;
  const featuredWorks = appItems.filter(item => item.type === 'work' && (item.featured === true || String(item.featured) === 'true'));
  if (featuredWorks.length === 0) return;
  let displayItems = [...featuredWorks, ...featuredWorks];
  track.innerHTML = displayItems.map(item => {
    const thumb = getItemThumbnail(item);
    return `
      <div onclick="openDetailModal('${item.id}')" class="min-w-[170px] max-w-[170px] sm:min-w-[250px] sm:max-w-[250px] glass-card glass-card-hover rounded-2xl overflow-hidden flex-shrink-0 border border-slate-800 flex flex-col justify-between cursor-pointer group whitespace-normal transition-transform">
        <div>
          <div class="relative h-28 sm:h-36 w-full overflow-hidden bg-slate-900">
            <img src="${thumb}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/img/clintwork/work1.png'" class="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" />
            ${getMediaOverlay(item)}
            <span class="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-slate-950/80 border border-slate-800 text-[9px] sm:text-xs font-semibold text-indigo-300 backdrop-blur-md">
              ${formatCategory(item.category)}
            </span>
          </div>
          <div class="p-3.5 sm:p-5 space-y-1.5 sm:space-y-2 text-left">
            <span class="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block truncate">${item.company}</span>
            <h3 class="font-bold text-white text-xs sm:text-base line-clamp-1 group-hover:text-indigo-400 transition-colors">${item.title}</h3>
            <p class="text-slate-400 text-[11px] sm:text-xs line-clamp-2 leading-relaxed">${item.description}</p>
          </div>
        </div>
        <div class="p-3.5 pt-0 sm:p-5 sm:pt-0">
          <button class="w-full py-2 sm:py-2.5 rounded-xl bg-slate-800 group-hover:bg-indigo-600 text-slate-200 group-hover:text-white font-semibold text-[11px] sm:text-xs transition-colors flex items-center justify-center gap-1.5 sm:gap-2">
            <span>${item.video ? 'Watch Video' : 'Quick Overview'}</span>
            <i class="fa-solid ${item.video ? 'fa-play' : 'fa-arrow-right'} text-[10px] sm:text-[11px]"></i>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;
  const iconColorMap = { indigo: "text-indigo-400", purple: "text-purple-400", pink: "text-pink-400", cyan: "text-cyan-400" };
  container.innerHTML = appSkills.map(skill => `
    <div class="glass-card p-4 sm:p-5 rounded-2xl border border-slate-800/80 space-y-3">
      <div class="flex justify-between items-center text-sm sm:text-base font-bold text-white">
        <span class="flex items-center gap-2.5">
          <i class="fa-solid ${skill.icon} ${iconColorMap[skill.color] || 'text-indigo-400'} text-base"></i>
          <span>${skill.name}</span>
        </span>
        <span class="text-xs sm:text-sm font-bold text-indigo-400">${skill.level}%</span>
      </div>
      <div class="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
        <div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000" style="width: ${skill.level}%"></div>
      </div>
    </div>
  `).join('');
}

function renderClientReviews() {
  const track = document.getElementById("reviews-slider-track");
  if (!track || appReviews.length === 0) return;
  let displayReviews = appReviews.filter(r => r.featured === true || String(r.featured) === 'true');
  if (displayReviews.length === 0) displayReviews = appReviews;
  const list = [...displayReviews, ...displayReviews];
  track.className = "flex flex-row flex-nowrap gap-3 sm:gap-6 items-stretch w-max animate-marquee-reviews hover:[animation-play-state:paused] py-2";
  track.innerHTML = list.map(item => `
    <div class="glass-card p-4 sm:p-6 rounded-2xl border border-slate-800/90 w-[260px] sm:w-[350px] md:w-[380px] shrink-0 flex flex-col justify-between select-none group hover:border-indigo-500/40 transition-all text-left">
      <div class="space-y-2.5 sm:space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex text-amber-400 text-xs gap-0.5">${'<i class="fa-solid fa-star"></i>'.repeat(item.rating || 5)}</div>
          <span class="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeClass(item.badgeColor)}">
            <i class="fa-solid fa-circle-check text-[7px] sm:text-[8px]"></i> ${item.platform}
          </span>
        </div>
        <p class="text-slate-300 text-xs sm:text-sm leading-relaxed italic line-clamp-4">"${item.review}"</p>
      </div>
      <div class="flex items-center gap-2.5 sm:gap-3 pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-slate-800/70">
        <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center font-bold text-white text-[11px] sm:text-xs shrink-0">
          ${item.initials || 'CL'}
        </div>
        <div class="truncate text-left">
          <h4 class="text-xs sm:text-sm font-bold text-white group-hover:text-indigo-400 transition-colors truncate">${item.name}</h4>
          <p class="text-[10px] sm:text-[11px] text-slate-400 truncate">${item.role} • ${item.country}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function renderAllReviewsGrid() {
  const container = document.getElementById('all-reviews-grid');
  if (!container) return;
  const searchTerm = (document.getElementById('review-search-input')?.value || '').toLowerCase();
  let items = appReviews;
  if (currentReviewsFilter !== 'all') items = items.filter(r => r.platform.toLowerCase() === currentReviewsFilter.toLowerCase());
  if (searchTerm) items = items.filter(r => r.name.toLowerCase().includes(searchTerm) || r.review.toLowerCase().includes(searchTerm) || r.role.toLowerCase().includes(searchTerm) || r.country.toLowerCase().includes(searchTerm));
  if (items.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-500 py-16 text-sm">No reviews found in this category.</p>`;
    return;
  }
  container.innerHTML = items.map(item => `
    <div class="glass-card glass-card-hover p-5 sm:p-6 rounded-2xl border border-slate-800 flex flex-col justify-between text-left space-y-4 relative overflow-hidden group">
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div class="flex text-amber-400 text-xs gap-1">${'<i class="fa-solid fa-star"></i>'.repeat(item.rating || 5)}</div>
          <span class="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getBadgeClass(item.badgeColor)}">
            <i class="fa-solid fa-circle-check text-[8px]"></i> ${item.platform}
          </span>
        </div>
        <p class="text-slate-300 text-xs sm:text-sm leading-relaxed italic">"${item.review}"</p>
      </div>
      <div class="flex items-center gap-3 pt-4 border-t border-slate-800/80">
        <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center font-bold text-white text-xs shrink-0">${item.initials || 'CL'}</div>
        <div class="truncate text-left">
          <h4 class="text-sm font-bold text-white truncate">${item.name}</h4>
          <p class="text-[11px] text-slate-400 truncate">${item.role} • <span class="text-slate-300 font-medium">${item.country}</span></p>
        </div>
      </div>
    </div>
  `).join('');
}

function filterReviewsPage(filter) {
  currentReviewsFilter = filter;
  document.querySelectorAll('.rev-filter-btn').forEach(btn => {
    btn.classList.remove('active-filter', 'bg-indigo-600', 'text-white');
    btn.classList.add('bg-slate-900', 'text-slate-300');
  });
  const activeBtn = document.getElementById(`rev-filter-${filter.replace(/\s+/g, '-')}`);
  if (activeBtn) {
    activeBtn.classList.add('active-filter', 'bg-indigo-600', 'text-white');
    activeBtn.classList.remove('bg-slate-900', 'text-slate-300');
  }
  renderAllReviewsGrid();
}

function searchReviewsPage() { renderAllReviewsGrid(); }

function filterDemos(category) {
  currentDemoFilter = category;
  document.querySelectorAll('.demo-filter-btn').forEach(btn => btn.classList.remove('active-filter'));
  const activeBtn = document.getElementById(`demo-filter-${category}`);
  if (activeBtn) activeBtn.classList.add('active-filter');
  renderDemosGrid();
}

function searchDemos() { renderDemosGrid(); }

function renderDemosGrid() {
  const container = document.getElementById('demo-grid-container');
  if (!container) return;
  const searchTerm = (document.getElementById('demo-search-input')?.value || '').toLowerCase();
  let items = appItems.filter(i => i.type === 'demo');
  if (currentDemoFilter !== 'all') items = items.filter(i => i.category === currentDemoFilter);
  if (searchTerm) items = items.filter(i => i.title.toLowerCase().includes(searchTerm) || i.description.toLowerCase().includes(searchTerm));
  if (items.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-500 py-12 text-sm">No service demos found in this category.</p>`;
    return;
  }
  container.innerHTML = items.map(item => `
    <div onclick="openDetailModal('${item.id}')" class="glass-card glass-card-hover rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between cursor-pointer group">
      <div>
        <div class="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
          <img src="${getItemThumbnail(item)}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/img/clintwork/work1.png'" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
          ${getMediaOverlay(item)}
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-semibold text-cyan-300 backdrop-blur-md">${formatCategory(item.category)}</span>
        </div>
        <div class="p-6 space-y-2 text-left">
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">${item.company}</span>
          <h3 class="font-bold text-white text-lg group-hover:text-cyan-400 transition-colors">${item.title}</h3>
          <p class="text-slate-400 text-xs line-clamp-2 leading-relaxed">${item.description}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function filterWorks(category) {
  currentWorkFilter = category;
  document.querySelectorAll('.work-filter-btn').forEach(btn => btn.classList.remove('active-filter'));
  const activeBtn = document.getElementById(`work-filter-${category}`);
  if (activeBtn) activeBtn.classList.add('active-filter');
  renderWorksGrid();
}

function searchWorks() { renderWorksGrid(); }

function renderWorksGrid() {
  const container = document.getElementById('work-grid-container');
  if (!container) return;
  const searchTerm = (document.getElementById('work-search-input')?.value || '').toLowerCase();
  let items = appItems.filter(i => i.type === 'work');
  if (currentWorkFilter !== 'all') items = items.filter(i => i.category === currentWorkFilter);
  if (searchTerm) items = items.filter(i => i.title.toLowerCase().includes(searchTerm) || i.description.toLowerCase().includes(searchTerm) || i.company.toLowerCase().includes(searchTerm));
  if (items.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-slate-500 py-12 text-sm">No client works found in this category.</p>`;
    return;
  }
  container.innerHTML = items.map(item => `
    <div onclick="openDetailModal('${item.id}')" class="glass-card glass-card-hover rounded-2xl overflow-hidden border border-slate-800 flex flex-col justify-between cursor-pointer group">
      <div>
        <div class="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
          <img src="${getItemThumbnail(item)}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/img/clintwork/work1.png'" class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
          ${getMediaOverlay(item)}
          <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-semibold text-purple-300 backdrop-blur-md">${formatCategory(item.category)}</span>
        </div>
        <div class="p-6 space-y-2 text-left">
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">${item.company}</span>
          <h3 class="font-bold text-white text-lg group-hover:text-purple-400 transition-colors">${item.title}</h3>
          <p class="text-slate-400 text-xs line-clamp-2 leading-relaxed">${item.description}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function initStatCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (!counters.length) return;
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        const step = target / 48;
        let current = 0;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.innerText = target;
            clearInterval(timer);
          } else {
            counter.innerText = Math.ceil(current);
          }
        }, 25);
        obs.unobserve(counter);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach(c => observer.observe(c));
}

function openDetailModal(id) {
  const item = appItems.find(i => String(i.id) === String(id));
  if (!item) return;
  const modalImg = document.getElementById('modal-img');
  const modalType = document.getElementById('modal-type');
  const modalCompany = document.getElementById('modal-company');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalLink = document.getElementById('modal-link');

  if (modalImg && modalImg.parentElement) {
    const parent = modalImg.parentElement;
    const thumb = getItemThumbnail(item);
    const videoEmbed = getVideoEmbed(item.video, thumb);
    const oldVideo = parent.querySelector('.modal-video-frame');
    const oldGallery = parent.parentElement.querySelector('.modal-gallery-container');
    if (oldVideo) oldVideo.remove();
    if (oldGallery) oldGallery.remove();

    if (videoEmbed) {
      modalImg.style.display = 'none';
      parent.className = "relative w-full h-auto rounded-xl bg-slate-950 border border-slate-800/80 overflow-hidden flex items-center justify-center p-0";
      const videoWrapper = document.createElement('div');
      videoWrapper.className = "modal-video-frame w-full h-full flex items-center justify-center";
      videoWrapper.innerHTML = videoEmbed;
      parent.appendChild(videoWrapper);
    } else {
      modalImg.style.display = 'block';
      modalImg.src = thumb;
      modalImg.className = "w-full h-auto object-cover object-top block";
      parent.className = "relative w-full h-56 sm:h-64 md:h-72 overflow-y-auto overflow-x-hidden rounded-xl bg-slate-950 border border-slate-800/80 no-scrollbar";
      parent.scrollTop = 0;

      if (item.gallery && item.gallery.length > 1) {
        const galleryContainer = document.createElement('div');
        galleryContainer.className = "modal-gallery-container mt-3 grid grid-cols-5 gap-2 w-full";
        item.gallery.forEach((imgUrl, index) => {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = "button";
          thumbBtn.className = `relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${index === 0 ? 'border-indigo-500 scale-[1.02]' : 'border-slate-800 opacity-70 hover:opacity-100'}`;
          thumbBtn.innerHTML = `<img src="${imgUrl}" alt="Thumbnail ${index + 1}" class="w-full h-full object-cover" />`;
          thumbBtn.onclick = () => {
            modalImg.src = imgUrl;
            parent.scrollTop = 0;
            galleryContainer.querySelectorAll('button').forEach(b => b.className = "relative aspect-square rounded-lg overflow-hidden border-2 border-slate-800 opacity-70 hover:opacity-100 transition-all");
            thumbBtn.className = "relative aspect-square rounded-lg overflow-hidden border-2 border-indigo-500 scale-[1.02] transition-all";
          };
          galleryContainer.appendChild(thumbBtn);
        });
        parent.after(galleryContainer);
      }
    }
  }

  if (modalType) modalType.textContent = formatCategory(item.category);
  if (modalCompany) modalCompany.textContent = item.company;
  if (modalTitle) modalTitle.textContent = item.title;
  if (modalDesc) modalDesc.textContent = item.description;
  if (modalLink) {
    modalLink.href = item.link || '#';
    modalLink.setAttribute('target', item.link && item.link !== '#' ? '_blank' : '_self');
  }
  const modal = document.getElementById('detail-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeDetailModal() {
  const modal = document.getElementById('detail-modal');
  if (modal) {
    const modalImg = document.getElementById('modal-img');
    if (modalImg && modalImg.parentElement) {
      const activeVideo = modalImg.parentElement.querySelector('.modal-video-frame');
      const activeGallery = document.querySelector('.modal-gallery-container');
      if (activeVideo) activeVideo.remove();
      if (activeGallery) activeGallery.remove();
      modalImg.style.display = 'block';
    }
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

window.addEventListener('click', (e) => {
  if (e.target === document.getElementById('detail-modal')) closeDetailModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDetailModal();
});

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'glass-card px-4 py-3 rounded-xl border border-indigo-500/40 text-white text-xs font-bold shadow-xl flex items-center gap-2 transition-all duration-300 pointer-events-auto';
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400 text-sm"></i> <span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Dynamic API Sync
let appAbout = null;
let appCV = null;
let appResearch = [];

async function syncPortfolioFromAPI() {
  try {
    const res = await fetch('/api/portfolio');
    const json = await res.json();
    if (!json.success || !json.data) return;
    const d = json.data;
    if (d.profile) {
      Object.assign(appProfile, d.profile);
      renderProfileInfo();
      document.querySelectorAll('[data-profile-email]').forEach(el => el.textContent = d.profile.email || 'hasinanjumjahin@gmail.com');
      document.querySelectorAll('[data-profile-phone]').forEach(el => el.textContent = d.profile.phone || '+880 1700-000000');
      document.querySelectorAll('[data-profile-location]').forEach(el => el.textContent = d.profile.location || 'Dhaka, Bangladesh');
      if (d.profile.socials) {
        Object.entries(d.profile.socials).forEach(([key, url]) => {
          document.querySelectorAll(`[data-social="${key}"]`).forEach(a => a.href = url);
        });
      }
    }
    if (Array.isArray(d.brands) && d.brands.length) {
      appBrands.length = 0;
      d.brands.forEach(b => appBrands.push({ ...b, maxWidth: b.maxWidth || 'max-w-[100px]' }));
      renderBrandSlider();
      renderAllClientsGrid();
    }
    if (Array.isArray(d.skills) && d.skills.length) {
      appSkills.length = 0;
      d.skills.forEach(s => appSkills.push(s));
      renderSkills();
    }
    if (Array.isArray(d.items) && d.items.length) {
      appItems.length = 0;
      d.items.forEach(i => appItems.push(i));
      renderHomePortfolioSlider();
      renderDemosGrid();
      renderWorksGrid();
    }
    if (Array.isArray(d.reviews) && d.reviews.length) {
      appReviews.length = 0;
      d.reviews.forEach(r => appReviews.push(r));
      renderClientReviews();
      renderAllReviewsGrid();
    }
    if (d.about) {
      appAbout = d.about;
      const hEl = document.getElementById('about-headline');
      const sEl = document.getElementById('about-story');
      if (hEl) hEl.textContent = appAbout.headline || '';
      if (sEl) sEl.textContent = appAbout.story || '';
      const eduEl = document.getElementById('about-education-list');
      if (eduEl && Array.isArray(appAbout.education)) {
        eduEl.innerHTML = appAbout.education.map(e => `
          <div class="glass-card p-5 rounded-2xl border border-slate-800/80 flex items-start justify-between gap-4">
            <div><h4 class="font-bold text-white text-base">${e.degree}</h4><p class="text-slate-400 text-xs mt-1">${e.institution}</p></div>
            <span class="px-3 py-1 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-indigo-300 text-xs font-semibold shrink-0">${e.year}</span>
          </div>`).join('');
      }
      const certEl = document.getElementById('about-certificates-grid');
      if (certEl && Array.isArray(appAbout.certificates)) {
        certEl.innerHTML = appAbout.certificates.map(c => `
          <div class="glass-card glass-card-hover rounded-2xl overflow-hidden border border-slate-800 group">
            <div class="h-44 bg-slate-900 overflow-hidden relative">
              <img src="${c.image || 'assets/img/clintwork/work1.png'}" onerror="this.src='assets/img/clintwork/work1.png'" class="w-full h-full object-cover" />
              <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 text-indigo-300 text-xs font-bold border border-slate-700">${c.year}</span>
            </div>
            <div class="p-5"><h4 class="font-bold text-white text-sm sm:text-base">${c.title}</h4><p class="text-slate-400 text-xs mt-1">${c.issuer}</p></div>
          </div>`).join('');
      }
      const galEl = document.getElementById('about-gallery-grid');
      if (galEl && Array.isArray(appAbout.gallery)) {
        galEl.innerHTML = appAbout.gallery.map(g => `
          <div class="glass-card glass-card-hover rounded-2xl overflow-hidden border border-slate-800">
            <div class="h-52 bg-slate-900 overflow-hidden"><img src="${g.image}" onerror="this.src='assets/img/clintwork/mabc1.png'" class="w-full h-full object-cover" /></div>
            <div class="p-4"><p class="text-slate-300 text-xs font-medium">${g.caption}</p></div>
          </div>`).join('');
      }
    }
    if (d.cv) {
      appCV = d.cv;
      const sumEl = document.getElementById('cv-summary');
      if (sumEl) sumEl.textContent = appCV.summary || '';
      const expEl = document.getElementById('cv-experience-list');
      if (expEl && Array.isArray(appCV.experience)) {
        expEl.innerHTML = appCV.experience.map(ex => `
          <div class="glass-card p-6 rounded-2xl border border-slate-800/80 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="font-bold text-white text-base sm:text-lg">${ex.role}</h4>
              <span class="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/50 text-purple-300 text-xs font-semibold">${ex.period}</span>
            </div>
            <p class="text-indigo-400 text-xs font-bold uppercase tracking-wider">${ex.company}</p>
            <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">${ex.details}</p>
          </div>`).join('');
      }
    }
    if (Array.isArray(d.research)) {
      appResearch = d.research;
      const rEl = document.getElementById('research-grid-container');
      if (rEl) {
        rEl.innerHTML = appResearch.map(r => `
          <div class="glass-card glass-card-hover p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/50 text-cyan-300 text-xs font-semibold">${r.category}</span>
                <span class="text-xs text-slate-400 font-semibold">${r.date}</span>
              </div>
              <h3 class="font-bold text-white text-lg leading-snug">${r.title}</h3>
              <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">${r.abstract}</p>
            </div>
          </div>`).join('');
      }
    }
  } catch (err) {}
}

async function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const origHtml = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = 'Sending...'; }
  const fd = new FormData(form);
  const payload = {
    name: fd.get('name') || '',
    email: fd.get('email') || '',
    phone: fd.get('phone') || '',
    service: fd.get('service') || 'General Inquiry',
    message: fd.get('message') || ''
  };
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.success) {
      form.reset();
      showToast("Message sent! Saved to Admin Panel & email notification sent.");
    } else {
      showToast(data.message || "Could not send message.");
    }
  } catch (err) {
    showToast("Network error while sending message.");
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderProfileInfo();
  renderBrandSlider();
  renderHomePortfolioSlider();
  renderSkills();
  renderDemosGrid();
  renderWorksGrid();
  renderClientReviews();
  renderAllClientsGrid();
  renderAllReviewsGrid();
  initStatCounters();
  syncPortfolioFromAPI();
});
