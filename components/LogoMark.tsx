// AI Builder Academy mark: a lightbulb (idea) built from blocks (building).
export default function LogoMark({ size = 32, title = "AI Builder Academy" }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      <rect width="100" height="100" rx="24" fill="#0c0d10" />
      <path d="M50 17C37.5 17 29 26 29 37.5c0 7.5 3.6 12.8 8.5 16.9 1.8 1.5 2.5 3.2 2.5 5.2V61h20v-1.4c0-2 .7-3.7 2.5-5.2C67.4 50.3 71 45 71 37.5 71 26 62.5 17 50 17Z" fill="#fff" />
      <rect x="43" y="30" width="14" height="14" rx="3.5" fill="#9db4ff" />
      <rect x="38" y="66" width="11" height="9" rx="2.5" fill="#fff" />
      <rect x="51" y="66" width="11" height="9" rx="2.5" fill="#fff" opacity=".6" />
      <rect x="44.5" y="78" width="11" height="6" rx="2.5" fill="#fff" opacity=".85" />
    </svg>
  );
}
