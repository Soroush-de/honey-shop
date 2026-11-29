import { brand } from "@/lib/brand";

export default function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "#fbf4e4" : "#3a2414";
  return (
    <span className="inline-flex items-center gap-2">
      <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden>
        <polygon points="20,2 36,11 36,29 20,38 4,29 4,11" fill={ink} />
        <path d="M20 9C20 9 12 19 12 24.5a8 8 0 0 0 16 0C28 19 20 9 20 9Z" fill="#e9a21b" />
      </svg>
      <span className="font-display text-2xl font-bold leading-none" style={{ color: ink }}>
        {brand.name}
      </span>
    </span>
  );
}
