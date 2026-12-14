"use client";

import { useRouter } from "next/navigation";

interface SeasonSelectProps {
  seasons: number[];
  selectedSeason: number | "ALL";
  includeAll?: boolean;
  onChangeSeason?: (season: number) => void;
  basePath?: string;
}

export default function SeasonSelect({
  seasons,
  selectedSeason,
  includeAll = false,
  onChangeSeason,
  basePath = "/hincha",
}: SeasonSelectProps) {
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (onChangeSeason && val !== "ALL") {
      onChangeSeason(Number(val));
      return;
    }

    if (val === "ALL") {
      router.push(`${basePath}?season=all`);
    } else {
      router.push(`${basePath}?season=${val}`);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <select
        aria-label="Seleccionar temporada"
        value={String(selectedSeason)}
        onChange={handleChange}
        className="h-9 pl-3.5 pr-8 rounded-[8px] bg-[#1d211e] border border-[#414942]/60 hover:border-[#2d6a4f] text-xs font-extrabold text-white uppercase tracking-wider appearance-none cursor-pointer focus:outline-none focus:border-[#2d6a4f] transition-colors"
      >
        {seasons.map((season) => (
          <option key={season} value={String(season)} className="bg-[#111412] text-white">
            {`Temporada ${season}`}
          </option>
        ))}
        {includeAll && seasons.length > 1 && (
          <option value="ALL" className="bg-[#111412] text-white">
            {"Histórico Total"}
          </option>
        )}
      </select>
      <span className="pointer-events-none absolute right-2.5 text-[10px] text-zinc-400">
        {"▾"}
      </span>
    </div>
  );
}
