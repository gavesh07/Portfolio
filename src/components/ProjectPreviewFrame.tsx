import type { ProjectItem } from '../data/portfolio';

interface ProjectPreviewFrameProps {
  project: ProjectItem;
  isColorActive?: boolean;
}

function CampusConnectDiagram() {
  return (
    <div className="w-full border border-white/[0.12] bg-[#111114] px-5 py-8 font-mono sm:px-6 sm:py-10">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-white/[0.09] pb-3 text-[11px] tracking-[0.12em]">
        <span className="text-[#F4F4F5]">AUTH_ARCHITECTURE // REST</span>
        <span className="shrink-0 text-[#FF4D00]">200 OK</span>
      </div>

      {/* Flow Diagram */}
      <div className="py-6">
        {/* Top node: CLIENT_UI */}
        <div className="flex items-center justify-between gap-3 border border-white/[0.14] bg-[#09090B] px-3.5 py-2.5 text-xs">
          <span className="text-[#8A8A93]">CLIENT_UI</span>
          <span className="text-[#FF4D00]">POST /auth/login</span>
        </div>

        {/* Visible branching SVG connector from CLIENT_UI to auth_routes.py & auth.py */}
        <div className="w-full" aria-hidden="true">
          <svg
            viewBox="0 0 200 32"
            preserveAspectRatio="none"
            className="block h-8 w-full overflow-visible"
          >
            {/* Central vertical stem from CLIENT_UI */}
            <line
              x1="100"
              y1="0"
              x2="100"
              y2="16"
              stroke="rgba(244, 244, 245, 0.45)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Horizontal branch bar */}
            <line
              x1="48"
              y1="16"
              x2="152"
              y2="16"
              stroke="rgba(244, 244, 245, 0.45)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Left vertical drop to auth_routes.py */}
            <line
              x1="48"
              y1="16"
              x2="48"
              y2="32"
              stroke="rgba(244, 244, 245, 0.45)"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Right vertical drop to auth.py */}
            <line
              x1="152"
              y1="16"
              x2="152"
              y2="32"
              stroke="#FF4D00"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            {/* Center junction node */}
            <circle cx="100" cy="16" r="2.2" fill="#FF4D00" />
          </svg>
        </div>

        {/* Bottom Python module nodes */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-white/[0.14] bg-[#09090B] px-3 py-2.5">
            <div className="text-xs font-medium text-[#F4F4F5]">auth_routes.py</div>
            <div className="mt-1 text-[10px] tracking-[0.08em] text-[#8A8A93]">
              ROUTE VALIDATION
            </div>
          </div>
          <div className="border border-[#FF4D00]/60 bg-[#09090B] px-3 py-2.5">
            <div className="text-xs font-medium text-[#F4F4F5]">auth.py</div>
            <div className="mt-1 text-[10px] tracking-[0.08em] text-[#FF4D00]">
              HASH + SESSION
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-4 border-t border-white/[0.09] pt-3 text-[10px] tracking-[0.12em] text-[#8A8A93]">
        <span>FLOWS: LOGIN / SIGNUP</span>
        <span className="shrink-0">PYTHON + REACT</span>
      </div>
    </div>
  );
}

export function ProjectPreviewFrame({
  project,
  isColorActive = false,
}: ProjectPreviewFrameProps) {
  if (project.previewImage) {
    return (
      <div className="w-full overflow-hidden border border-white/[0.12] bg-[#111114]">
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={project.previewImage}
            alt={`${project.title} live website screenshot`}
            loading="lazy"
            className={`block h-full w-full object-cover object-top transition-[filter,transform] duration-500 ${
              isColorActive
                ? 'grayscale-0'
                : 'grayscale group-hover:grayscale-0 group-focus-within:grayscale-0'
            }`}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full transition-[filter] duration-500 ${
        isColorActive
          ? 'grayscale-0'
          : 'grayscale group-hover:grayscale-0 group-focus-within:grayscale-0'
      }`}
    >
      <CampusConnectDiagram />
    </div>
  );
}
