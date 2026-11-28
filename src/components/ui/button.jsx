import { cn } from "../../lib/utils";
const variants = {
  default: "bg-lime-300 text-zinc-950 hover:bg-lime-200",
  outline: "border border-white/15 bg-white/[0.04] text-white hover:bg-white/10",
  ghost: "text-zinc-300 hover:bg-white/10 hover:text-white"
};
export function Button({ className, variant = "default", ...props }) {
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 disabled:pointer-events-none disabled:opacity-50", variants[variant], className)} {...props} />;
}