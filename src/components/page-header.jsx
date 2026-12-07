import dynamic from "next/dynamic";

const AmbientPoly3D = dynamic(() => import("./three/AmbientPoly3D"), {
  ssr: false,
});

export function PageHeader({ title, subtitle }) {
  return (
    <header className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200/80 animate-reveal">
      <div>
        <h1 className="font-semibold tracking-tight text-4xl text-slate-950">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-500 text-sm font-mono mt-1.5">{subtitle}</p>
        )}
      </div>
      <AmbientPoly3D />
    </header>
  );
}
