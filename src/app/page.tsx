"use client";

import { useMemo, useState } from "react";

const CITY_SUGGESTIONS = [
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Mumbai",
  "Pune",
  "Delhi",
  "Kolkata",
  "Ahmedabad",
  "Jaipur",
  "Goa",
  "Coimbatore",
  "Madurai",
  "Kochi",
  "Mysuru",
  "Mangalore",
  "Vizag",
  "Vijayawada",
  "Indore",
  "Nagpur",
  "Surat",
  "Lucknow",
  "Noida",
  "Gurugram",
  "Chandigarh",
  "Bhopal",
];

const TRENDING_ROUTES: ReadonlyArray<[string, string]> = [
  ["Bengaluru", "Hyderabad"],
  ["Mumbai", "Goa"],
  ["Chennai", "Madurai"],
  ["Delhi", "Jaipur"],
];

type Field = "from" | "to";

const suggestionMatches = (query: string, exclude?: string) => {
  if (!query) {
    return [];
  }

  const normalized = query.toLowerCase();

  return CITY_SUGGESTIONS.filter((city) => {
    if (exclude && city.toLowerCase() === exclude.toLowerCase()) {
      return false;
    }

    return city.toLowerCase().includes(normalized);
  }).slice(0, 6);
};

type AutoCompleteInputProps = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  suggestions: string[];
  onSelect: (value: string) => void;
  isActive: boolean;
  onFocus: () => void;
};

const AutoCompleteInput = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  suggestions,
  onSelect,
  isActive,
  onFocus,
}: AutoCompleteInputProps) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-slate-600" htmlFor={id}>
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm outline-none transition-[box-shadow,border-color] focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
      />
      {isActive && suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 z-10 mt-2 max-h-60 overflow-y-auto rounded-2xl border border-slate-100 bg-white/95 shadow-xl backdrop-blur">
          {suggestions.map((city) => (
            <li key={city}>
              <button
                type="button"
                className="flex w-full items-center justify-between px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                onMouseDown={(event) => {
                  event.preventDefault();
                  onSelect(city);
                }}
              >
                {city}
                <span className="text-xs text-slate-400">↲</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

export default function Home() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [statusMessage, setStatusMessage] = useState(
    "Trip preview will appear here once journey details are wired up."
  );
  const [activeDropdown, setActiveDropdown] = useState<Field | null>(null);

  const fromSuggestions = useMemo(
    () => suggestionMatches(fromCity, toCity),
    [fromCity, toCity]
  );

  const toSuggestions = useMemo(
    () => suggestionMatches(toCity, fromCity),
    [toCity, fromCity]
  );

  const disableSearch =
    !fromCity ||
    !toCity ||
    fromCity.trim().toLowerCase() === toCity.trim().toLowerCase();

  const handleSearch = () => {
    if (disableSearch) {
      return;
    }

    setStatusMessage(
      `We will soon show personalized plans for ${fromCity} → ${toCity}.`
    );
    setActiveDropdown(null);
  };

  const handleSwap = () => {
    if (!fromCity && !toCity) {
      return;
    }

    setFromCity(toCity);
    setToCity(fromCity);
    setActiveDropdown(null);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#0f172a,_#020617_60%)] px-6 py-16 text-slate-900 md:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <header className="space-y-4 text-center text-white md:text-left">
          <p className="inline-flex rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
            Early preview
          </p>
          <h1 className="font-[family-name:var(--font-geist-sans)] text-4xl font-semibold leading-tight md:text-5xl">
            Plan multi-city journeys in seconds
          </h1>
          <p className="text-lg text-sky-100 md:max-w-2xl">
            Enter origin and destination and we will stitch together the best
            routes, stays, and tips so you can focus on the fun part.
          </p>
        </header>

        <section className="rounded-[32px] bg-white/90 p-6 shadow-2xl shadow-sky-900/20 backdrop-blur-lg md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end">
            <AutoCompleteInput
              id="from"
              label="From"
              placeholder="Where are you starting?"
              value={fromCity}
              onChange={setFromCity}
              suggestions={fromSuggestions}
              onSelect={(value) => {
                setFromCity(value);
                setActiveDropdown(null);
              }}
              isActive={activeDropdown === "from"}
              onFocus={() => setActiveDropdown("from")}
            />

            <button
              type="button"
              onClick={handleSwap}
              aria-label="Swap origin and destination"
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900 md:mb-2 md:self-center"
            >
              ⇅
            </button>

            <AutoCompleteInput
              id="to"
              label="To"
              placeholder="Where do you want to go?"
              value={toCity}
              onChange={setToCity}
              suggestions={toSuggestions}
              onSelect={(value) => {
                setToCity(value);
                setActiveDropdown(null);
              }}
              isActive={activeDropdown === "to"}
              onFocus={() => setActiveDropdown("to")}
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-slate-500">
              Trending itineraries:
              <span className="ml-2 space-x-2">
                {TRENDING_ROUTES.map(([from, to]) => (
                  <button
                    key={`${from}-${to}`}
                    type="button"
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-200"
                    onClick={() => {
                      setFromCity(from);
                      setToCity(to);
                      setActiveDropdown(null);
                    }}
                  >
                    {from} → {to}
                  </button>
                ))}
              </span>
            </div>
            <button
              type="button"
              onClick={handleSearch}
              disabled={disableSearch}
              className="rounded-2xl bg-sky-600 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Plan my trip
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white shadow-lg shadow-black/20 md:p-10">
          <h2 className="text-2xl font-semibold">Live itineraries coming soon</h2>
          <p className="mt-2 text-sky-100">{statusMessage}</p>
          <p className="mt-4 text-sm text-slate-200">
            This space will soon feature route breakdowns, hotel picks, and
            local experiences tailored to every stop on your journey.
          </p>
        </section>
      </div>
    </main>
  );
}
