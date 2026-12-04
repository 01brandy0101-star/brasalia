// La marca: una gema facetada que se enciende como una brasa.
export function Gem({ size = 40, id = 'gem', draw = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={'gem' + (draw ? ' gem-draw' : '')}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFD36A" />
          <stop offset=".55" stopColor="#FF7A1A" />
          <stop offset="1" stopColor="#FF3D0F" />
        </linearGradient>
        <linearGradient id={`${id}-f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB23A" stopOpacity=".55" />
          <stop offset="1" stopColor="#FF3D0F" stopOpacity=".05" />
        </linearGradient>
      </defs>
      <path className="gem-fill" d="M22 26 32 8 42 26 32 56Z" fill={`url(#${id}-f)`} />
      <path className="gem-line gem-outer" d="M32 8 54 26 32 56 10 26Z" fill="none" stroke={`url(#${id}-g)`} strokeWidth="3.2" strokeLinejoin="round" pathLength="1" />
      <path className="gem-line gem-inner" d="M10 26H54M22 26 32 8 42 26 32 56Z" fill="none" stroke={`url(#${id}-g)`} strokeWidth="2" strokeLinejoin="round" opacity=".85" pathLength="1" />
    </svg>
  );
}

export function Wordmark({ className = '' }) {
  return <span className={'wordmark ' + className}>BRASALIA</span>;
}
