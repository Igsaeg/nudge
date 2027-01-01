import type { LucideIcon } from "lucide-react";

type ButtonProps = {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  text?: string;
  icon?: LucideIcon;
  src?: string;
  theme: keyof typeof Themes;
  active?: boolean;
};

const Themes = {
  "accent": `
    [--bg:var(--color-accent)]
    [--hover:var(--color-accent-hover)]
    [--active:var(--hover)]
    [--text:var(--color-canvas)]
  `,
  "ghost": `
    [--bg:transparent]
    [--hover:var(--color-hover)]
    [--active:var(--color-active)]
    [--text:var(--color-text-primary)]
  `,
}

export default function Button({
  type = "button",
  onClick, text,
  icon: Icon,
  src,
  theme,
  active
}: ButtonProps) {
  return (
    <button
      className={`${Themes[theme]}
                  ${text ? "pr-sidebar-p" : ""}
                  ${active ? "bg-(--active)" : "bg-(--bg) hover:bg-(--hover) active:bg-(--active)"}
                  rounded-lg h-icon-container inline-flex items-center
                  hover:cursor-pointer`}
      type={type}
      onClick={onClick}
    >
      <span className="h-full aspect-square grid place-items-center">
        {Icon && (<Icon className="size-icon-size text-(--text)" strokeWidth={2.5} />)}
        {src && (<img className="size-5.5 rounded" src={src} />)}
      </span>
      {text && (<span className="text-(--text) text-xs tracking-wide">{text}</span>)}
    </button>
  );
}