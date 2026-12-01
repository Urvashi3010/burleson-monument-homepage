interface MonumentSilhouetteProps {
  variant:
    | 'upright'
    | 'slant'
    | 'bench'
    | 'ledger'
    | 'obelisk'
    | 'marker'
    | 'botanical-arch'
    | 'companion-study';
  className?: string;
}

export function MonumentSilhouette({ variant, className = '' }: MonumentSilhouetteProps) {
  return (
    <div
      className={`relative flex items-center justify-center bg-[#F4EFE9] border border-[#DDD5CC] overflow-hidden ${className}`}
    >
      {/* Subtle architectural drafting grid */}
      <svg
        className="w-full h-full max-w-[320px] max-h-[240px] text-[#3D4E46]"
        viewBox="0 0 320 220"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#8D757E" strokeOpacity="0.12" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="320" height="220" fill={`url(#grid-${variant})`} />

        {variant === 'marker' && (
          <g>
            {/* Outer granite margin */}
            <rect x="64" y="66" width="192" height="104" rx="2" fill="#E3DDD5" stroke="#5E7369" strokeWidth="1.2" />
            {/* Cast bronze plaque */}
            <rect x="78" y="78" width="164" height="80" rx="1.5" fill="#7D6970" fillOpacity="0.22" stroke="#665159" strokeWidth="1.2" />
            <rect x="84" y="84" width="152" height="68" stroke="#665159" strokeWidth="0.7" strokeDasharray="2 2" />
            {/* Botanical ornament */}
            <path d="M138 100C148 94 172 94 182 100" stroke="#3D4E46" strokeWidth="1" />
            <line x1="112" y1="116" x2="208" y2="116" stroke="#242423" strokeWidth="1.2" strokeOpacity="0.55" />
            <line x1="130" y1="129" x2="190" y2="129" stroke="#242423" strokeWidth="0.9" strokeOpacity="0.4" />
            {/* Dimension line */}
            <line x1="64" y1="186" x2="256" y2="186" stroke="#706D68" strokeWidth="0.75" />
            <line x1="64" y1="181" x2="64" y2="191" stroke="#706D68" strokeWidth="0.75" />
            <line x1="256" y1="181" x2="256" y2="191" stroke="#706D68" strokeWidth="0.75" />
            <text x="160" y="198" textAnchor="middle" fill="#706D68" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
              28" × 16" Flush Granite Border
            </text>
          </g>
        )}

        {variant === 'obelisk' && (
          <g>
            {/* Base */}
            <rect x="52" y="158" width="216" height="20" fill="#DDD6CD" stroke="#3D4E46" strokeWidth="1.1" />
            {/* Left & Right Wings */}
            <path d="M62 158V122C62 119 112 121 124 128V158H62Z" fill="#E8E3DC" stroke="#5E7369" strokeWidth="1.1" />
            <path d="M258 158V122C258 119 208 121 196 128V158H258Z" fill="#E8E3DC" stroke="#5E7369" strokeWidth="1.1" />
            {/* Central Stele */}
            <path d="M124 158V54C124 46 140 38 160 38C180 38 196 46 196 54V158H124Z" fill="#EFEAE4" stroke="#242423" strokeWidth="1.25" />
            <circle cx="160" cy="64" r="10" stroke="#665159" strokeWidth="1" />
            <line x1="138" y1="90" x2="182" y2="90" stroke="#242423" strokeWidth="1.2" strokeOpacity="0.65" />
            <line x1="143" y1="104" x2="177" y2="104" stroke="#242423" strokeWidth="0.9" strokeOpacity="0.4" />
            <text x="160" y="198" textAnchor="middle" fill="#706D68" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
              68" Span Estate Elevation
            </text>
          </g>
        )}

        {variant === 'ledger' && (
          <g>
            {/* Pitched Bevel Profile */}
            <polygon points="74,158 246,158 232,102 88,102" fill="#E5DFD7" stroke="#242423" strokeWidth="1.2" />
            <polygon points="88,102 232,102 222,82 98,82" fill="#EFEAE4" stroke="#5E7369" strokeWidth="1.1" />
            <line x1="114" y1="126" x2="206" y2="126" stroke="#242423" strokeWidth="1.2" strokeOpacity="0.6" />
            <line x1="128" y1="140" x2="192" y2="140" stroke="#242423" strokeWidth="0.9" strokeOpacity="0.4" />
            <text x="160" y="186" textAnchor="middle" fill="#706D68" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
              28" W × 10" H Tapered Bevel
            </text>
          </g>
        )}

        {(variant === 'botanical-arch' ||
          variant === 'companion-study' ||
          variant === 'upright' ||
          variant === 'slant' ||
          variant === 'bench') && (
          <g>
            {/* Full architectural elevation study */}
            <rect x="78" y="160" width="164" height="18" fill="#E2DCD3" stroke="#3D4E46" strokeWidth="1.1" />
            <path
              d="M96 160V64C96 46 126 36 160 36C194 36 224 46 224 64V160H96Z"
              fill="#F9F6F2"
              stroke="#242423"
              strokeWidth="1.25"
            />
            <path
              d="M104 152V68C104 54 130 45 160 45C190 45 216 54 216 68V152"
              stroke="#8D757E"
              strokeWidth="0.85"
              strokeDasharray="3 2"
            />
            {/* Botanical vine motif */}
            <path
              d="M160 54C152 63 142 66 132 64M160 54C168 63 178 66 188 64M160 54V74"
              stroke="#3D4E46"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <line x1="122" y1="96" x2="198" y2="96" stroke="#242423" strokeWidth="1.3" strokeOpacity="0.6" />
            <line x1="132" y1="112" x2="188" y2="112" stroke="#242423" strokeWidth="0.95" strokeOpacity="0.4" />
            <line x1="138" y1="126" x2="182" y2="126" stroke="#665159" strokeWidth="0.9" strokeOpacity="0.55" />
            {/* Dimension guides */}
            <line x1="60" y1="36" x2="60" y2="178" stroke="#706D68" strokeWidth="0.7" />
            <line x1="56" y1="36" x2="64" y2="36" stroke="#706D68" strokeWidth="0.7" />
            <line x1="56" y1="178" x2="64" y2="178" stroke="#706D68" strokeWidth="0.7" />
            <text x="160" y="198" textAnchor="middle" fill="#706D68" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">
              Full-Scale Studio Elevation · 1:12
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
