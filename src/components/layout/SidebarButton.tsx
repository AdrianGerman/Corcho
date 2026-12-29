import type { ButtonHTMLAttributes } from "react"
import clsx from "clsx"
import type { LucideIcon } from "lucide-react"
import {
  sidebarItemClasses,
  type SidebarItemTone,
} from "../../lib/sidebarItemClasses"
import { SidebarItemLabel } from "./SidebarItemLabel"

interface SidebarButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  label: string
  icon: LucideIcon
  collapsed: boolean
  tone?: Exclude<SidebarItemTone, "active">
  iconClassName?: string
  shortcut?: string
}

export function SidebarButton({
  label,
  icon: Icon,
  collapsed,
  tone = "idle",
  iconClassName,
  shortcut,
  className,
  ...props
}: SidebarButtonProps) {
  const collapsedTitle = shortcut ? `${label} (${shortcut})` : label

  return (
    <button
      type="button"
      title={collapsed ? collapsedTitle : undefined}
      className={clsx(sidebarItemClasses(tone), className)}
      {...props}
    >
      <Icon
        className={clsx(
          "size-5 shrink-0 transition-transform group-hover:scale-110",
          iconClassName,
        )}
      />
      <SidebarItemLabel collapsed={collapsed}>{label}</SidebarItemLabel>
      {shortcut && !collapsed && (
        <kbd className="ml-auto rounded border border-current/30 px-1.5 py-0.5 text-[10px] font-medium opacity-70">
          {shortcut}
        </kbd>
      )}
    </button>
  )
}
