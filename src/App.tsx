const experiences = [
  {
    role: "대표 공인중개사",
    company: "네오가치공간 공인중개사무소 · 용인, 수지",
    period: "현재",
    desc: "상가 매매·임대 중개, 입지상권 분석 컨설팅, MD설계 기반 상업시설 기획",
  },
  {
    role: "영업총괄 상무",
    company: "디에스글로벌㈜",
    period: "前",
    desc: "영업 조직 총괄, 국내외 대형 거래처 관리 및 신규 시장 개척",
  },
  {
    role: "Director",
    company: "HP (Hewlett Packard)",
    period: "前",
    desc: "글로벌 IT 기업, MPS Program 운영 및 파트너 관리",
  },
  {
    role: "해외영업 및 마케팅 장기근속",
    company: "삼성전자",
    period: "前",
    desc: "미국 주재 경험 포함, 해외영업 및 마케팅 분야 장기근속",
  },
];

const specialties = [
  {
    title: "상가 매매 · 임대",
    desc: "용인·수지 지역 상가 및 근린생활시설 매매·임대 전문 중개",
  },
  {
    title: "입지 · 상권 분석",
    desc: "유동인구, 배후세대, 경쟁업종 분석을 통한 최적 입지 컨설팅",
  },
  {
    title: "MD설계 · 상업시설 기획",
    desc: "상업시설 MD구성 설계 및 업종 배치 기획 컨설팅",
  },
  {
    title: "창업 입지 상담",
    desc: "예비 창업자 대상 업종별 최적 상권 및 점포 선정 상담",
  },
];

const licenses = [
  "공인중개사",
  "상가분석사",
  "입지상권 분석상담사",
  "상업시설 MD설계사",
];

const dotColors = ["#BA7517", "#378ADD", "#378ADD", "#888780"];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-10 px-4">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">

        {/* Hero */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 flex items-center gap-5 flex-wrap">
          <img
           src="/Profile.jpg"
           alt="이인석 대표"
           className="w-16 h-16 rounded-full object-cover shrink-0"
           />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-400 mb-1">네오가치공간 공인중개사무소 · 용인, 수지</p>
            <h1 className="text-xl font-medium text-gray-900 dark:text-gray-100 mb-1">이인석 대표</h1>
            <p className="text-sm text-gray-500 mb-3">공인중개사 · 상가분석 · 입지상권 전문</p>
            <div className="flex gap-2 flex-wrap">
              {["공인중개사", "상가분석사", "삼성전자 장기근속", "용인 · 수지"].map((tag, i) => (
                <span key={tag} className={`text-xs px-2.5 py-1 rounded-full border ${
                  i < 2
                    ? "bg-amber-50 text-amber-800 border-amber-200"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700"
                }`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <a href="tel:031-000-0000"
              className="text-sm px-4 py-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 transition-colors text-center">
              상담 문의
            </a>
            <a href="#"
              className="text-sm px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 transition-colors text-center">
              블로그
            </a>
          </div>
        </section>

        {/* About */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <h2 className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">소개</h2>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            삼성전자 해외영업·마케팅 장기근속(미국 주재 포함)과 HP Director,
            디에스글로벌㈜ 영업총괄 상무를 거친 풍부한 비즈니스 경험을 바탕으로,
            용인·수지 지역의 상가 및 부동산 중개를 전문으로 합니다.
            단순한 중개를 넘어 입지 분석과 상권 컨설팅을 통해 고객의 최적 의사결정을 돕습니다.
          </p>
        </section>

        {/* Experience */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <h2 className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">주요 경력</h2>
          <div className="flex flex-col gap-6">
            {experiences.map((exp, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: dotColors[i] }} />
                  {i < experiences.length - 1 && (
                    <div className="w-px flex-1 bg-gray-100 dark:bg-gray-800 mt-1" />
                  )}
                </div>
                <div className={`flex-1 ${i < experiences.length - 1 ? "pb-6 border-b border-gray-100 dark:border-gray-800" : ""}`}>
                  <div className="flex justify-between items-start flex-wrap gap-1 mb-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{exp.role}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">{exp.period}</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{exp.company}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{exp.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Specialties */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <h2 className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">전문 분야</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {specialties.map((s) => (
              <div key={s.title} className="border border-gray-100 dark:border-gray-800 rounded-xl p-4">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">{s.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Licenses */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
          <h2 className="text-xs font-medium uppercase tracking-widest text-gray-400 mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">보유 자격증</h2>
          <div className="flex gap-3 flex-wrap">
            {licenses.map((l) => (
              <span key={l} className="text-sm px-4 py-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                {l}
              </span>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}