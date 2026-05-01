import { useState } from "react";

const content = {
  ko: {
    role: "공인중개사 · 상가분석 · 입지상권 전문",
    office: "네오가치공간 공인중개사무소 · 용인, 수지",
    consult: "상담 문의",
    blog: "블로그",
    aboutTitle: "소개",
    about:
      "삼성전자 해외영업·마케팅(미국 주재 포함)과 HP Director, 디에스글로벌㈜ 영업총괄 상무를 거친 풍부한 비즈니스 경험을 바탕으로, 용인·수지 지역의 상가 및 부동산 중개를 전문으로 합니다. 단순한 중개를 넘어 입지 분석과 상권 컨설팅을 통해 고객의 최적 의사결정을 돕습니다.",
    careerTitle: "주요 경력",
    specialtyTitle: "전문 분야",
    licenseTitle: "보유 자격증",
    now: "현재",
    prev: "前",
    experiences: [
      { role: "대표 공인중개사", company: "네오가치공간 공인중개사무소 · 용인, 수지", period: "현재", desc: "상가 매매·임대 중개, 입지상권 분석 컨설팅, MD설계 기반 상업시설 기획" },
      { role: "영업총괄 상무", company: "디에스글로벌㈜", period: "前", desc: "영업 조직 총괄, 국내외 대형 거래처 관리 및 신규 시장 개척" },
      { role: "Director", company: "HP (Hewlett Packard)", period: "前", desc: "글로벌 IT 기업, MPS Program 운영 및 파트너 관리" },
      { role: "해외영업 및 마케팅", company: "삼성전자", period: "前", desc: "미국 주재포함, 해외영업 및 마케팅 분야 28년근무" },
    ],
    specialties: [
      { title: "상가 매매 · 임대", desc: "용인·수지 지역 상가 및 근린생활시설 매매·임대 전문 중개" },
      { title: "입지 · 상권 분석", desc: "유동인구, 배후세대, 경쟁업종 분석을 통한 최적 입지 컨설팅" },
      { title: "MD설계 · 상업시설 기획", desc: "상업시설 MD구성 설계 및 업종 배치 기획 컨설팅" },
      { title: "창업 입지 상담", desc: "예비 창업자 대상 업종별 최적 상권 및 점포 선정 상담" },
    ],
    licenses: ["공인중개사", "상가분석사", "입지상권 분석상담사", "상업시설 MD설계사"],
    tags: ["공인중개사", "상가분석사", "삼성전자 장기근속", "용인 · 수지"],
  },
  en: {
    role: "Licensed Realtor · Commercial Property · Location Analysis",
    office: "NEO Value Space Real Estate · Yongin, Suji",
    consult: "Consultation",
    blog: "Blog",
    aboutTitle: "About",
    about:
      "With extensive business experience including long-term service at Samsung Electronics (overseas sales & marketing, including US assignment), HP Director, and Executive Managing Director at DS Global Co., Ltd., I specialize in commercial real estate brokerage in the Yongin-Suji area. Beyond simple brokerage, I help clients make optimal decisions through location analysis and commercial district consulting.",
    careerTitle: "Career",
    specialtyTitle: "Expertise",
    licenseTitle: "Licenses & Certifications",
    now: "Current",
    prev: "Former",
    experiences: [
      { role: "CEO & Licensed Realtor", company: "NEO Value Space Real Estate · Yongin, Suji", period: "Current", desc: "Commercial property sales & leasing, location analysis consulting, MD-based commercial facility planning" },
      { role: "Executive Managing Director", company: "DS Global Co., Ltd.", period: "Former", desc: "Nationwide sales organization management, major client relations & new market development" },
      { role: "Director", company: "HP (Hewlett Packard)", period: "Former", desc: "Global IT company, MPS Program operation and partner management" },
      { role: "Long-term Overseas Sales & Marketing", company: "Samsung Electronics", period: "Former", desc: "28+ years including US assignment, overseas sales and marketing" },
    ],
    specialties: [
      { title: "Commercial Sales & Leasing", desc: "Specialized brokerage for commercial properties in Yongin-Suji area" },
      { title: "Location & District Analysis", desc: "Optimal location consulting through foot traffic, residential base & competition analysis" },
      { title: "MD Design & Facility Planning", desc: "Commercial facility MD composition design and tenant mix planning" },
      { title: "Startup Location Consulting", desc: "Optimal commercial district and store selection consulting for prospective entrepreneurs" },
    ],
    licenses: ["Licensed Real Estate Agent", "Commercial Property Analyst", "Location & District Analysis Consultant", "Commercial Facility MD Designer"],
    tags: ["Licensed Realtor", "Commercial Analyst", "Samsung 28yrs", "Yongin · Suji"],
  },
};

const dotColors = ["#B45309", "#3B82F6", "#3B82F6", "#6B7280"];

export default function App() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState<"ko" | "en">("ko");
  const t = content[lang];

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">

        {/* Top bar */}
        <div className="sticky top-0 z-10 flex justify-end gap-2 px-6 py-3 border-b border-gray-100 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm">
          <button
            onClick={() => setLang(lang === "ko" ? "en" : "ko")}
            className="text-xs px-3 py-1.5 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors font-medium"
          >
            {lang === "ko" ? "EN" : "한국어"}
          </button>
          <button
            onClick={() => setDark(!dark)}
            className="text-xs px-3 py-1.5 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
          >
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-16 flex flex-col gap-16">

          {/* Hero */}
          <section className="flex flex-col gap-6">
            <div className="flex items-center gap-5">
              <img src="/Profile.jpg" alt="이인석" className="w-20 h-20 rounded-2xl object-cover" />
              <div>
                <h1 className="text-2xl font-semibold tracking-tight mb-1">이인석</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">{t.office}</p>
              </div>
            </div>
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">{t.role}</p>
            <div className="flex gap-2 flex-wrap">
              {t.tags.map((tag) => (
                <span key={tag} className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-gray-400 font-medium">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              <a href="tel:031-000-0000" className="text-sm px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-medium transition-colors">
                {t.consult}
              </a>
              <a href="#" className="text-sm px-5 py-2 rounded-full border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                {t.blog}
              </a>
            </div>
          </section>

          {/* Divider */}
          <hr className="border-gray-100 dark:border-zinc-800" />

          {/* About */}
          <section className="flex flex-col gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500">{t.aboutTitle}</h2>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{t.about}</p>
          </section>

          {/* Career */}
          <section className="flex flex-col gap-6">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500">{t.careerTitle}</h2>
            <div className="flex flex-col gap-8">
              {t.experiences.map((exp, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center pt-1">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: dotColors[i] }} />
                    {i < t.experiences.length - 1 && <div className="w-px flex-1 bg-gray-100 dark:bg-zinc-800 mt-2" />}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                      <p className="text-sm font-semibold">{exp.role}</p>
                      <span className="text-xs text-gray-400 dark:text-zinc-500">{exp.period}</span>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-zinc-500 mb-2">{exp.company}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Specialties */}
          <section className="flex flex-col gap-6">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500">{t.specialtyTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.specialties.map((s) => (
                <div key={s.title} className="p-4 rounded-2xl bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800">
                  <p className="text-sm font-semibold mb-1">{s.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Licenses */}
          <section className="flex flex-col gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-zinc-500">{t.licenseTitle}</h2>
            <div className="flex gap-2 flex-wrap">
              {t.licenses.map((l) => (
                <span key={l} className="text-sm px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900 font-medium">
                  {l}
                </span>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}