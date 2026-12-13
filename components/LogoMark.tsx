// AI Builder Academy mark: an idea (lightbulb) made of building blocks, with an AI spark.
export default function LogoMark({ size = 32, title = "AI Builder Academy" }: { size?: number; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={title}>
      <rect width="100" height="100" rx="24" fill="#0c0d10"/>
      <path d="M50 12C36.2 12 26.5 21.9 26.5 34.6c0 8.2 3.9 14.1 9.4 18.6 2 1.7 3 3.6 3 5.9V61h22.2v-1.9c0-2.3 1-4.2 3-5.9 5.5-4.5 9.4-10.4 9.4-18.6C73.5 21.9 63.8 12 50 12Z" fill="#fff"/>
       <rect x="40.5" y="34.5" width="8.5" height="8.5" rx="2" fill="#0c0d10"/>
      <rect x="51" y="34.5" width="8.5" height="8.5" rx="2" fill="#0c0d10"/>
       <rect x="40.5" y="24" width="8.5" height="8.5" rx="2" fill="#0c0d10"/>
       <rect x="51.3" y="23.3" width="8" height="8" rx="1.8" fill="#8fa6ff" transform="rotate(45 55.3 27.3)"/>
      <rect x="38.5" y="65" width="10.5" height="8" rx="2.5" fill="#fff"/>
      <rect x="51" y="65" width="10.5" height="8" rx="2.5" fill="#cdbfff"/>
      <rect x="44.5" y="76" width="11" height="8" rx="2.5" fill="#fff"/>
    </svg>
  );
}
