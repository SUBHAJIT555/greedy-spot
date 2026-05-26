import { Category } from "@/types/category";
import Image from "next/image";
import Link from "next/link";

export const cardThemes = [
  { bg: "bg-sunny-yellow", imageBg: "bg-white", badge: "bg-ink text-sunny-yellow" },
  { bg: "bg-mint-pop", imageBg: "bg-white", badge: "bg-ink text-mint-pop" },
  { bg: "bg-white", imageBg: "bg-cream", badge: "bg-green-600 text-white" },
  { bg: "bg-green-600", imageBg: "bg-white", badge: "bg-sunny-yellow text-ink" },
] as const;

export function getCategoryTheme(id: number) {
  return cardThemes[(id - 1) % cardThemes.length];
}

function getCategoryAccent(id: number) {
  const theme = getCategoryTheme(id);
  return {
    panel: theme.bg,
    tag: theme.badge,
  };
}

interface SingleItemProps {
  item: Category;
  index?: number;
}

const SingleItem = ({ item, index = 0 }: SingleItemProps) => {
  const accent = getCategoryAccent(item.id);
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/shop?category=${item.slug}`}
      className="group flex h-full flex-col overflow-hidden border-2 border-ink bg-white shadow-brutal-sm transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
    >
      <div className="flex items-center justify-between gap-1 border-b-2 border-ink px-2 py-1.5">
        <span className="text-lg font-extrabold leading-none text-ink">{number}</span>
        {item.badge && (
          <span
            className={`max-w-[72px] truncate border border-ink px-1 py-px text-[8px] font-bold uppercase leading-tight sm:max-w-none sm:border-2 sm:px-1.5 sm:text-[9px] ${accent.tag}`}
            title={item.badge}
          >
            {item.badge}
          </span>
        )}
      </div>

      <div
        className={`flex flex-1 items-center justify-center border-b-2 border-ink py-2 ${accent.panel}`}
      >
        <Image
          src={item.img}
          alt={item.title}
          width={80}
          height={64}
          className="h-auto max-h-[52px] w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-[58px]"
        />
      </div>

      <div className="flex items-center justify-between gap-1.5 bg-cream px-2 py-2">
        <h3 className="line-clamp-2 text-[11px] font-extrabold leading-tight text-ink sm:text-xs">
          {item.title}
        </h3>
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center border-2 border-ink bg-ink text-[10px] font-bold text-sunny-yellow transition-colors group-hover:bg-green-600 group-hover:text-white sm:h-7 sm:w-7"
          aria-hidden
        >
          →
        </span>
      </div>
    </Link>
  );
};

export default SingleItem;
