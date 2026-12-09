// About Me 탭을 불러오는 동안 보이는 화면
// - 로딩 스피너: 파스텔 팝콘 알갱이 3개가 동그랗게 돌며 통통 튑니다 (CSS @keyframes)
// - 스켈레톤 UI: 실제 화면(기본 정보 카드 · 이야기 탭 · 스킬 카드)과 같은 자리에 반짝이는 빈 상자
export default function LoadingSkeleton() {
  return (
    <div className="loading-page" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true">
        <span className="spinner__kernel" />
        <span className="spinner__kernel" />
        <span className="spinner__kernel" />
      </div>
      <p className="loading-page__text">숨은 이야기를 꺼내는 중…</p>

      <div className="skeleton-layout" aria-hidden="true">
        <div className="skeleton-card skeleton-card--profile">
          <span className="skeleton skeleton--circle" />
          <span className="skeleton skeleton--line w-60" />
          <span className="skeleton skeleton--line w-80" />
          <span className="skeleton skeleton--line w-40" />
        </div>
        <div className="skeleton-card">
          <div className="skeleton-tabs">
            <span className="skeleton skeleton--pill" />
            <span className="skeleton skeleton--pill" />
            <span className="skeleton skeleton--pill" />
          </div>
          <span className="skeleton skeleton--line w-100" />
          <span className="skeleton skeleton--line w-90" />
          <span className="skeleton skeleton--line w-70" />
        </div>
        <div className="skeleton-grid">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton-card skeleton-card--skill">
              <span className="skeleton skeleton--line w-50" />
              <span className="skeleton skeleton--bar" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
