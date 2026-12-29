
interface ProjectLogoProps {
  projectId: string;
  size?: number;
  className?: string;
}

const IMAGE_LOGOS: Record<string, string> = {
  mercy: '/logos/mercy.png',
  terrax: '/logos/terrax.png',
  orbit: '/logos/orbit.png',
  persista: '/logos/persista.png',
  endpointx: '/logos/endpointx.png',
  rill: '/logos/rill.png',
  deltacode: '/logos/deltacode.png',
  dono: '/logos/dono.png',
  streamlog: '/logos/streamlog.png',
  obsidia: '/logos/obsidia.png',
  nova: '/logos/nova.png',
  'structured-output-parser': '/logos/structured-output-parser.png',
  paper: '/logos/paper.png',
  'rate-limiter': '/logos/rate-limiter.png',
};

export default function ProjectLogo({
  projectId,
  size = 48,
  className = '',
}: ProjectLogoProps) {
  const imageSrc = IMAGE_LOGOS[projectId];

  if (imageSrc) {
    return (
      <span
        aria-hidden="true"
        style={{
          width: size,
          height: size,
          minWidth: size,
          minHeight: size,
          display: 'inline-flex',
          flexShrink: 0,
          position: 'relative',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'transparent',
          border: 'none',
          boxSizing: 'border-box',
        }}
        className={className}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt=""
          draggable={false}
          style={{
            display: 'block',
            width: '84%',
            height: '84%',
            maxWidth: 'none',
            maxHeight: 'none',
            objectFit: 'contain',
            visibility: 'visible',
            opacity: 1,
            position: 'relative',
            zIndex: 1,
            border: 'none',
            borderRadius: 0,
          }}
        />
      </span>
    );
  }

  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true as const,
    className,
  };

  switch (projectId) {
    default:
      return (
        <svg {...shared}>
          <circle cx="24" cy="24" r="8" stroke="#f0ece6" strokeWidth="2" />
          <circle cx="24" cy="24" r="3" fill="#fc8a7d" />
        </svg>
      );
  }
}
