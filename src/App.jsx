import { useState } from "react";

const COMPANY_WIG = {
  goal: 10000000000,
  current: 1220000000,
  monthly: [
    { month: "1월", actual: 720000000, target: 1670000000 },
    { month: "2월", actual: 500000000, target: 1670000000 },
    { month: "3월", actual: null, target: 1670000000 },
    { month: "4월", actual: null, target: 1670000000 },
    { month: "5월", actual: null, target: 1670000000 },
    { month: "6월", actual: null, target: 1670000000 },
  ],
  domestic: { goal: 7000000000, current: 950000000 },
  overseas: { goal: 3000000000, current: 270000000 },
};

const teams = [
  { name: "퍼포먼스마케팅", lag: 91.0, lead: 100.0, status: "yellow", lagLabel: "ROAS 달성률", leadLabel: "소재 테스트 건수", lagDetail: "목표 ROAS 180% 기준 91% 수준", note: "광고 지표 재정의 필요" },
  { name: "광고", lag: 85.0, lead: 90.0, status: "yellow", lagLabel: "CTR 달성률", leadLabel: "소재 제작 건수", lagDetail: "유튜브 CTR 목표 미달", note: "유튜브 CTR 목표 미달" },
  { name: "웹앱/데이터", lag: 100.0, lead: 95.0, status: "green", lagLabel: "스프린트 완료율", leadLabel: "태스크 완료율", lagDetail: "스프린트 정상 진행", note: "스프린트 정상 진행" },
  { name: "운영", lag: 100.0, lead: 100.0, status: "green", lagLabel: "운영 목표 달성률", leadLabel: "프로세스 개선 건수", lagDetail: "정상", note: "정상" },
  { name: "해외", lag: 78.0, lead: 85.0, status: "yellow", lagLabel: "해외 매출 달성률", leadLabel: "채널 확장 건수", lagDetail: "북미 매출 회복 중", note: "북미 매출 회복 중" },
  { name: "디자인", lag: 100.0, lead: 100.0, status: "green", lagLabel: "납기 준수율", leadLabel: "산출물 건수", lagDetail: "정상", note: "정상" },
  { name: "제품", lag: 70.0, lead: 80.0, status: "yellow", lagLabel: "제품 목표 달성률", leadLabel: "개발 마일스톤 완료율", lagDetail: "엑소좀 앰플 용기사 이관 검토 중", note: "엑소좀 앰플 용기사 이관 검토" },
  { name: "브랜드마케팅", lag: 95.0, lead: 90.0, status: "green", lagLabel: "브랜드 KPI 달성률", leadLabel: "콘텐츠 발행 건수", lagDetail: "클렌저 IMC 기획 중", note: "클렌저 IMC 기획 중" },
  { name: "북미", lag: 82.0, lead: 88.0, status: "yellow", lagLabel: "북미 매출 달성률", leadLabel: "채널 세팅 완료율", lagDetail: "FBA 입고 준비 중", note: "FBA 입고 준비" },
  { name: "MD", lag: 100.0, lead: 100.0, status: "green", lagLabel: "MD 목표 달성률", leadLabel: "발주 정확도", lagDetail: "정상", note: "정상" },
  { name: "CX", lag: 128.0, lead: 61.0, status: "green", lagLabel: "AI 자동종결 비중", leadLabel: "시나리오 학습 건수", lagDetail: "목표 30% → 실적 38.4% (128% 달성)", note: "AI 자동종결 128% 달성" },
  { name: "물류", lag: 90.0, lead: 85.0, status: "yellow", lagLabel: "재고 효율 달성률", leadLabel: "SKU 정리 완료율", lagDetail: "cADPR 재고부족 이슈 (리드타임 3개월)", note: "cADPR 재고부족 이슈" },
  { name: "브랜드파트너십", lag: 41.8, lead: 30.0, status: "yellow", lagLabel: "공구/마켓 매출 달성률", leadLabel: "신규 채널 컨택 수", lagDetail: "2월 실적 1억4,634만 / 목표 3억5,000만", note: "메타 ROAS 과집계 이슈" },
];

const STATUS = {
  green: { bg: "#0d9e6e", light: "#e6f9f2", label: "달성" },
  yellow: { bg: "#f59e0b", light: "#fffbeb", label: "진행" },
  red: { bg: "#ef4444", light: "#fef2f2", label: "위험" },
};

const fmt억 = (v) => {
  if (v >= 100000000) return `${(v / 100000000).toFixed(1)}억`;
  if (v >= 10000000) return `${(v / 10000000).toFixed(1)}천만`;
  return `${(v / 10000).toFixed(0)}만`;
};

function Arc({ value, color, size = 68 }) {
  const capped = Math.min(value, 150);
  const pct = capped / 150;
  const r = size / 2 - 8;
  const cx = size / 2, cy = size / 2;
  const toRad = (d) => d * Math.PI / 180;
  const startA = toRad(-220);
  const arc = (a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [sx, sy] = arc(startA);
  const endA = startA + pct * toRad(260);
  const [ex, ey] = arc(endA);
  const [tx1, ty1] = arc(startA);
  const [tx2, ty2] = arc(startA + toRad(260));
  const trackD = `M ${tx1} ${ty1} A ${r} ${r} 0 1 1 ${tx2} ${ty2}`;
  const fillD = pct > 0.01 ? `M ${sx} ${sy} A ${r} ${r} 0 ${pct > 0.5 ? 1 : 0} 1 ${ex} ${ey}` : "";
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      <path d={trackD} fill="none" stroke="#e5e7eb" strokeWidth="5" strokeLinecap="round" />
      {fillD && <path d={fillD} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" />}
      <text x={cx} y={cy + 5} textAnchor="middle" fill={color} fontSize="11" fontWeight="700" fontFamily="'DM Mono', monospace">
        {value >= 100 ? `${Math.round(value)}%` : `${value.toFixed(1)}%`}
      </text>
    </svg>
  );
}

function Bar({ value, color, height = 5 }) {
  const w = Math.min(value, 150) / 150 * 100;
  return (
    <div style={{ width: "100%", height, background: "#f0f0f0", borderRadius: 4, overflow: "hidden" }}>
      <div style={{ width: `${w}%`, height: "100%", background: color, borderRadius: 4, transition: "width 1s ease" }} />
    </div>
  );
}

function TeamCard({ team, index }) {
  const [expanded, setExpanded] = useState(false);
  const st = STATUS[team.status];
  const avg = (Math.min(team.lag, 130) + Math.min(team.lead, 130)) / 2;
  const scoreColor = avg >= 100 ? STATUS.green.bg : avg >= 75 ? STATUS.yellow.bg : STATUS.red.bg;
  const lagColor = team.lag >= 100 ? STATUS.green.bg : team.lag >= 75 ? STATUS.yellow.bg : STATUS.red.bg;
  const leadColor = team.lead >= 100 ? STATUS.green.bg : team.lead >= 75 ? STATUS.yellow.bg : STATUS.red.bg;

  return (
    <div onClick={() => setExpanded(!expanded)} style={{
      background: expanded ? st.light : "#fff",
      border: `1.5px solid ${expanded ? st.bg : "#ebebeb"}`,
      borderRadius: 16, padding: "18px 16px 14px", cursor: "pointer",
      transition: "all 0.2s ease",
      transform: expanded ? "translateY(-2px)" : "none",
      boxShadow: expanded ? `0 8px 24px ${st.bg}22` : "0 1px 4px rgba(0,0,0,0.06)",
      animationDelay: `${index * 0.04}s`, animation: "fadeUp 0.4s ease both",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#111", letterSpacing: "-0.3px" }}>{team.name}</div>
          <div style={{ fontSize: 9, color: "#aaa", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>2026 · 2월 4주차</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, background: st.light, border: `1px solid ${st.bg}44`, borderRadius: 20, padding: "3px 8px" }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: st.bg }} />
          <span style={{ fontSize: 9, fontWeight: 600, color: st.bg, fontFamily: "'DM Mono', monospace" }}>{st.label}</span>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 12 }}>
        <div style={{ textAlign: "center" }}>
          <Arc value={team.lag} color={lagColor} size={66} />
          <div style={{ fontSize: 8.5, color: "#999", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>후행지표</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <Arc value={team.lead} color={leadColor} size={66} />
          <div style={{ fontSize: 8.5, color: "#999", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>선행지표</div>
        </div>
      </div>

      <div style={{ marginBottom: expanded ? 0 : 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
          <span style={{ fontSize: 8.5, color: "#aaa", fontFamily: "'DM Mono', monospace" }}>종합</span>
          <span style={{ fontSize: 8.5, fontWeight: 700, color: scoreColor, fontFamily: "'DM Mono', monospace" }}>{avg.toFixed(1)}%</span>
        </div>
        <Bar value={avg} color={scoreColor} />
      </div>

      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #e8e8e8", animation: "fadeUp 0.2s ease" }}>
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 8.5, color: "#aaa", fontFamily: "'DM Mono', monospace", marginBottom: 3 }}>📌 후행 — {team.lagLabel}</div>
            <div style={{ fontSize: 11, color: "#333", fontWeight: 500, lineHeight: 1.5 }}>{team.lagDetail}</div>
          </div>
          <div style={{ marginBottom: 10 }}>
            <div style={{ fontSize: 8.5, color: "#aaa", fontFamily: "'DM Mono', monospace", marginBottom: 3 }}>🎯 선행 — {team.leadLabel}</div>
            <div style={{ fontSize: 11, color: "#555" }}>{team.lead.toFixed(1)}% 달성</div>
          </div>
          <div style={{ fontSize: 9.5, color: "#888", lineHeight: 1.5, paddingTop: 8, borderTop: "1px dashed #eee" }}>
            💬 {team.note}
          </div>
        </div>
      )}

      {!expanded && (
        <div style={{ fontSize: 8.5, color: "#ddd", textAlign: "center", marginTop: 8, fontFamily: "'DM Mono', monospace" }}>tap to expand ↓</div>
      )}
    </div>
  );
}

function CompanyWIG() {
  const pct = COMPANY_WIG.current / COMPANY_WIG.goal * 100;
  const expectedPct = 2 / 6 * 100;
  const gap = COMPANY_WIG.goal - COMPANY_WIG.current;
  const monthlyNeeded = gap / 4;
  const domPct = COMPANY_WIG.domestic.current / COMPANY_WIG.domestic.goal * 100;
  const ovsPct = COMPANY_WIG.overseas.current / COMPANY_WIG.overseas.goal * 100;
  const isOnTrack = pct >= expectedPct;

  return (
    <div style={{
      background: "linear-gradient(135deg, #09090b 0%, #0f172a 100%)",
      borderRadius: 20, padding: "28px 28px 22px", marginBottom: 24,
      border: "1px solid #1e1e2e", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "#0d9e6e0d", pointerEvents: "none" }} />
      <div style={{ position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#0d9e6e", boxShadow: "0 0 8px #0d9e6e" }} />
          <span style={{ fontSize: 10, color: "#444", fontFamily: "'DM Mono', monospace", letterSpacing: "1.5px" }}>2026 H1 전사 가중목 후행지표</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20 }}>
          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={{ fontSize: 11, color: "#555", marginBottom: 8, fontFamily: "'DM Mono', monospace" }}>
              전사 매출 100억 달성 (국내 70억 + 해외 30억) · 6월 30일 마감
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 38, fontWeight: 800, color: "#fff", letterSpacing: "-2px" }}>{fmt억(COMPANY_WIG.current)}</span>
              <span style={{ fontSize: 14, color: "#444" }}>/ 100억</span>
              <span style={{ fontSize: 20, fontWeight: 700, color: isOnTrack ? "#0d9e6e" : "#f59e0b", fontFamily: "'DM Mono', monospace" }}>
                {pct.toFixed(1)}%
              </span>
            </div>

            {/* 프로그레스 */}
            <div style={{ position: "relative", height: 10, background: "#1a1a2e", borderRadius: 8, overflow: "visible", marginBottom: 6 }}>
              {/* 기대치 점선 */}
              <div style={{ position: "absolute", left: `${expectedPct}%`, top: -4, bottom: -4, width: 1.5, background: "#333", zIndex: 2 }} />
              <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg, #059669, #34d399)", borderRadius: 8, transition: "width 1.2s ease", position: "relative", zIndex: 1 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 8.5, color: "#333", fontFamily: "'DM Mono', monospace" }}>0</span>
              <span style={{ fontSize: 8.5, color: "#333", fontFamily: "'DM Mono', monospace" }}>기대 페이스 {expectedPct.toFixed(0)}%</span>
              <span style={{ fontSize: 8.5, color: "#333", fontFamily: "'DM Mono', monospace" }}>100억</span>
            </div>

            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#f59e0b15", border: "1px solid #f59e0b33", borderRadius: 8, padding: "5px 10px" }}>
              <span style={{ fontSize: 9.5, color: "#f59e0b", fontFamily: "'DM Mono', monospace" }}>
                잔여 {fmt억(gap)} · 월평균 {fmt억(monthlyNeeded)} 필요 (4개월)
              </span>
            </div>
          </div>

          {/* 국내/해외 + 월별 */}
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              {[
                { label: "국내", current: COMPANY_WIG.domestic.current, goal: COMPANY_WIG.domestic.goal, pct: domPct, color: "#60a5fa" },
                { label: "해외", current: COMPANY_WIG.overseas.current, goal: COMPANY_WIG.overseas.goal, pct: ovsPct, color: "#a78bfa" },
              ].map(s => (
                <div key={s.label} style={{ background: "#111", borderRadius: 10, padding: "12px 16px", border: "1px solid #1e1e2e", minWidth: 100 }}>
                  <div style={{ fontSize: 9, color: "#444", fontFamily: "'DM Mono', monospace", marginBottom: 5 }}>{s.label} / {fmt억(s.goal)}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 3 }}>{fmt억(s.current)}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: s.color, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>{s.pct.toFixed(1)}%</div>
                  <Bar value={s.pct} color={s.color} height={3} />
                </div>
              ))}
            </div>

            {/* 월별 미니 바 */}
            <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
              {COMPANY_WIG.monthly.map((m) => {
                const h = m.actual ? Math.min(m.actual / m.target * 100, 120) : 0;
                return (
                  <div key={m.month} style={{ textAlign: "center", width: 36 }}>
                    <div style={{ height: 32, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                      <div style={{
                        width: 20, height: `${m.actual ? h : 100}%`,
                        background: m.actual ? (h >= 100 ? "#059669" : "#f59e0b") : "#111",
                        borderRadius: "3px 3px 0 0",
                        border: m.actual ? "none" : "1px dashed #222",
                        minHeight: m.actual ? 4 : 0,
                      }} />
                    </div>
                    <div style={{ fontSize: 8, color: m.actual ? "#888" : "#2a2a2a", fontFamily: "'DM Mono', monospace", marginTop: 3 }}>{m.month}</div>
                    {m.actual && <div style={{ fontSize: 7.5, color: "#555", fontFamily: "'DM Mono', monospace" }}>{fmt억(m.actual)}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("전체");
  const greenCount = teams.filter(t => t.status === "green").length;
  const yellowCount = teams.filter(t => t.status === "yellow").length;
  const filtered = filter === "전체" ? teams : teams.filter(t =>
    t.status === (filter === "달성" ? "green" : "yellow")
  );

  return (
    <div style={{ minHeight: "100vh", background: "#f4f4f5" }}>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        * { box-sizing: border-box; }
      `}</style>

      <div style={{ background: "#09090b", padding: "18px 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.5px" }}>리필드 가중목 점수판</h1>
            <p style={{ fontSize: 9.5, color: "#333", margin: "3px 0 0", fontFamily: "'DM Mono', monospace" }}>4DX Scoreboard · 13 Teams · 2026 FEB W4</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {[{ label: "달성", value: greenCount, color: "#0d9e6e" }, { label: "진행", value: yellowCount, color: "#f59e0b" }].map(s => (
              <div key={s.label} style={{ textAlign: "center", background: "#111", borderRadius: 10, padding: "7px 14px", border: "1px solid #1e1e1e" }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: s.color, fontFamily: "'DM Mono', monospace" }}>{s.value}</div>
                <div style={{ fontSize: 8.5, color: "#444", fontFamily: "'DM Mono', monospace" }}>{s.label} 팀</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "22px 32px 40px" }}>
        <CompanyWIG />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontSize: 13, fontWeight: 700, color: "#111", margin: 0 }}>팀별 점수판</h2>
          <div style={{ display: "flex", gap: 6 }}>
            {["전체", "달성", "진행"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: "4px 12px", borderRadius: 20,
                border: filter === f ? "none" : "1.5px solid #e0e0e0",
                background: filter === f ? "#09090b" : "#fff",
                color: filter === f ? "#fff" : "#666",
                fontSize: 11, fontWeight: 600, cursor: "pointer", transition: "all 0.15s",
              }}>
                {f}{f !== "전체" && ` (${f === "달성" ? greenCount : yellowCount})`}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(205px, 1fr))", gap: 12 }}>
          {filtered.map((team, i) => <TeamCard key={team.name} team={team} index={i} />)}
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: 9.5, color: "#ccc", fontFamily: "'DM Mono', monospace" }}>
          카드를 탭하면 후행/선행지표 상세 내용을 확인할 수 있어요
        </div>
      </div>
    </div>
  );
}
