import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const LOGO_PATH = "/Images/three_angels_tree_logo.png";

type SiteLogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export function SiteLogo({ variant = "header", className }: SiteLogoProps) {
  const isHeader = variant === "header";

  return (
    <img
      src={LOGO_PATH}
      alt={SITE.name}
      width={720}
      height={240}
      className={cn(
        "h-auto w-auto object-contain",
        isHeader
          ? "max-h-14 w-[min(100%,11rem)] sm:max-h-16 sm:w-[13rem] lg:max-h-[4.75rem] lg:w-[15rem] xl:w-[17rem]"
          : "max-h-32 w-[min(100%,22rem)] sm:max-h-36 sm:w-[28rem] object-left",
        className,
      )}
    />
  );
}
