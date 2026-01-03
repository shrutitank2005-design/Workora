import { cn } from "@/lib/utils";
import workoraLogo from "@/assets/workora-logo.png";

interface LogoAvatarProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export const LogoAvatar = ({ className, size = "md" }: LogoAvatarProps) => {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
    xl: "w-32 h-32",
  };

  return (
    <div
      className={cn(
        "relative rounded-full overflow-hidden bg-background border-2 border-secondary/20 flex items-center justify-center",
        sizes[size],
        className
      )}
    >
      <img
        src={workoraLogo}
        alt="Workora"
        className="w-full h-full object-cover p-1"
      />
    </div>
  );
};
