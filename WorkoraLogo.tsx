import { cn } from "@/lib/utils";

interface WorkoraLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "full" | "icon";
}

export const WorkoraLogo = ({ 
  className, 
  size = "md", 
  variant = "full" 
}: WorkoraLogoProps) => {
  const sizes = {
    sm: { icon: "w-8 h-8", text: "text-lg" },
    md: { icon: "w-10 h-10", text: "text-xl" },
    lg: { icon: "w-12 h-12", text: "text-2xl" },
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Logo Icon */}
      <div className={cn(
        "relative rounded-xl gradient-primary flex items-center justify-center",
        sizes[size].icon
      )}>
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
        >
          <path
            d="M8 10L12 22L16 14L20 22L24 10"
            stroke="hsl(168 76% 50%)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="16"
            cy="8"
            r="2.5"
            fill="hsl(168 76% 50%)"
          />
        </svg>
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-secondary rounded-full border-2 border-background" />
      </div>
      
      {/* Logo Text */}
      {variant === "full" && (
        <span className={cn(
          "font-display font-bold tracking-tight text-foreground",
          sizes[size].text
        )}>
          Workora
        </span>
      )}
    </div>
  );
};
