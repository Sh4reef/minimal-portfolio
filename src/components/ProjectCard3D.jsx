import Image from "next/image";
import { useRef, useState } from "react";

export default function ProjectCard3D({ project }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <a
      ref={cardRef}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group relative flex flex-col justify-between bg-white/80 backdrop-blur-sm border border-slate-200/80 hover:border-slate-300 rounded-2xl p-6 shadow-sm hover:shadow-project overflow-hidden will-change-transform"
    >
      {/* Dynamic cursor glare */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, rgba(37, 99, 235, 0.08), transparent 60%)`,
        }}
      />

      <div className="relative rounded-xl mb-5 overflow-hidden bg-slate-100 border border-slate-200/60">
        {project.image ? (
          <Image
            loading="lazy"
            decoding="async"
            className="w-full h-48 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            width={560}
            height={300}
            alt={project.title}
            src={project.image}
          />
        ) : (
          <div className="w-full h-48 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
            <Image
              loading="lazy"
              decoding="async"
              className="w-20 h-20 object-contain rounded-2xl shadow-sm transition-transform duration-500 group-hover:scale-105"
              width={80}
              height={80}
              alt={project.title}
              src={project.logo}
            />
          </div>
        )}
      </div>

      <div className="relative">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <h3 className="text-slate-950 font-semibold tracking-tight text-lg group-hover:text-blue-600 transition-colors">
            {project.title}
          </h3>
          <span className="font-mono text-[11px] text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
            ↗
          </span>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        {project.tags && (
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] tracking-tight px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/60"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
