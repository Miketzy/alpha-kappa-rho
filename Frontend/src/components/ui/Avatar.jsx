import { initials, avatarColor } from "../../lib/format";

export default function Avatar({ name, size = 40, className = "" }) {
  const color = avatarColor(name);
  return (
    <div
      className={`grid shrink-0 place-items-center rounded-full font-semibold text-white ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.38,
        background: `linear-gradient(135deg, ${color}, ${color}cc)`,
      }}
      title={name}
    >
      {initials(name)}
    </div>
  );
}
