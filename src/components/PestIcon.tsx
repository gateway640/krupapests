import type { PestIconKey } from "@/data/services";
import { Building2, Sparkles } from "lucide-react";

export function KrupaLogoMark({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Krupa Pest Management Since 2015 Logo"
    >
      {/* Outer Gold & Green Ring matching banner emblem */}
      <circle cx="50" cy="50" r="46" stroke="#F5B800" strokeWidth="6" />
      <path
        d="M50 4 A46 46 0 0 0 14 78"
        stroke="#0F6B33"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Home silhouette in gold */}
      <path
        d="M50 24 L27 43 H33 V61 H67 V43 H73 L50 24 Z"
        fill="#F5B800"
      />
      <rect x="45" y="47" width="10" height="14" rx="1.5" fill="#FFFFFF" />
      {/* Protective Green Hand cradling the home */}
      <path
        d="M22 66 C30 61 38 64 49 69 C58 73 67 71 77 65 C79 64 81 67 78 70 C68 79 53 82 39 76 C31 73 25 71 21 71 C18 71 19 67 22 66 Z"
        fill="#0F6B33"
      />
    </svg>
  );
}

export function PestIcon({
  iconKey,
  className = "w-8 h-8",
}: {
  iconKey: PestIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "termite":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <ellipse cx="32" cy="18" rx="6" ry="7" />
          <ellipse cx="32" cy="30" rx="5" ry="6" />
          <ellipse cx="32" cy="46" rx="8" ry="11" />
          <path
            d="M28 13 L21 6 M36 13 L43 6 M27 25 L14 20 M37 25 L50 20 M27 32 L12 34 M37 32 L52 34 M26 40 L14 48 M38 40 L50 48"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "rodent":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 42 C16 28 28 22 40 26 C47 28 53 33 55 37 C56 39 54 42 50 42 H20 C17 42 16 42 16 42 Z" />
          <circle cx="43" cy="24" r="5" />
          <circle cx="48" cy="33" r="1.6" fill="#FFFFFF" />
          <path
            d="M17 39 C10 39 7 32 10 25"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "cockroach":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <ellipse cx="32" cy="20" rx="6" ry="5" />
          <ellipse cx="32" cy="37" rx="9" ry="14" />
          <path
            d="M29 16 C23 8 16 6 12 6 M35 16 C41 8 48 6 52 6 M25 27 L12 22 M39 27 L52 22 M23 36 L10 38 M41 36 L54 38 M25 46 L13 54 M39 46 L51 54"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "bed-bugs":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="32" cy="17" r="5" />
          <ellipse cx="32" cy="36" rx="12" ry="14" />
          <path
            d="M28 14 L23 8 M36 14 L41 8 M22 28 L11 23 M42 28 L53 23 M20 37 L9 38 M44 37 L55 38 M23 46 L13 54 M41 46 L51 54"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "house-fly":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="32" cy="20" r="5" />
          <ellipse cx="32" cy="38" rx="7" ry="11" />
          <ellipse cx="21" cy="31" rx="9" ry="5" transform="rotate(-32 21 31)" opacity="0.55" />
          <ellipse cx="43" cy="31" rx="9" ry="5" transform="rotate(32 43 31)" opacity="0.55" />
          <path
            d="M27 25 L16 19 M37 25 L48 19 M26 36 L14 39 M38 36 L50 39 M27 45 L18 54 M37 45 L46 54"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "mosquito":
      return (
        <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="32" cy="20" r="4.5" />
          <ellipse cx="32" cy="37" rx="4.5" ry="13" />
          <ellipse cx="22" cy="29" rx="10" ry="3.5" transform="rotate(-28 22 29)" opacity="0.55" />
          <ellipse cx="42" cy="29" rx="10" ry="3.5" transform="rotate(28 42 29)" opacity="0.55" />
          <path
            d="M32 16 V7 M28 24 L11 16 L7 25 M36 24 L53 16 L57 25 M28 33 L10 38 L8 49 M36 33 L54 38 L56 49 M29 44 L17 57 M35 44 L47 57"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case "commercial-amc":
      return <Building2 className={className} aria-hidden="true" />;
    case "disinfection":
      return <Sparkles className={className} aria-hidden="true" />;
  }
}
