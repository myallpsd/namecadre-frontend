"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type DomainSearchTab = "domains" | "pricing" | "beast";

type DomainMarketplaceRow = {
  domain: string;
  badges?: Array<{ label: string; tone: "blue" | "mint" | "amber" | "gray" }>;
  oldPrice?: string;
  price?: string;
  addToCartLabel?: string;
  registeredLabel?: string;
  info?: boolean;
};

type TldPricingRow = {
  tld: string;
  register: string;
  renew: string;
  icannFee: string;
  transfer: string;
  protected?: boolean;
};

type BeastCategory = {
  id: string;
  label: string;
  options: string[];
};

type BeastState = {
  tldSearch: string;
  keywords: string[];
  selectedTlds: string[];
  prefixTags: string[];
  suffixTags: string[];
  minPrice: string;
  maxPrice: string;
  useDomainHacks: boolean;
  dropLastVowel: boolean;
  pluralizeNouns: boolean;
  hidePremiums: boolean;
  hideUnavailables: boolean;
  prefixSuffix: boolean;
};

const TAB_OPTIONS: Array<{ id: DomainSearchTab; label: string; iconClass: string }> = [
  { id: "domains", label: "Domains", iconClass: "fas fa-location-dot" },
  { id: "pricing", label: "Pricing", iconClass: "fas fa-dollar-sign" },
  { id: "beast", label: "Beast Mode", iconClass: "fas fa-sliders" },
];

const SUGGESTED_DOMAIN_ROWS: DomainMarketplaceRow[] = [
  {
    domain: "hbjb.org",
    badges: [{ label: "GET 27% OFF", tone: "mint" }, { label: "-16.70%", tone: "blue" }],
    oldPrice: "$9.80/yr",
    price: "$6.48",
    addToCartLabel: "Add to cart",
    info: true,
  },
  {
    domain: "hbjb.ai",
    badges: [{ label: "+16.25%", tone: "amber" }],
    price: "$79.98",
    addToCartLabel: "Add to cart",
    info: true,
  },
];

const ALL_DOMAIN_ROWS: DomainMarketplaceRow[] = [
  { domain: "hbjb.it.com", badges: [{ label: "+0.00%", tone: "blue" }], oldPrice: "$25.88/yr", price: "$3.62", addToCartLabel: "Add to cart" },
  { domain: "hbjb.inc", badges: [{ label: "-54.64%", tone: "blue" }], oldPrice: "$2,059.30/yr", price: "$258.75", addToCartLabel: "Add to cart" },
  { domain: "hbjb.xyz", badges: [{ label: "REGISTERED IN 2025", tone: "gray" }], registeredLabel: "Registered" },
  { domain: "hbjb.io", badges: [{ label: "-12.51%", tone: "blue" }], oldPrice: "$51.75/yr", price: "$31.98", addToCartLabel: "Add to cart" },
  { domain: "hbjb.chat", badges: [{ label: "-33.41%", tone: "blue" }], oldPrice: "$36.23/yr", price: "$5.18", addToCartLabel: "Add to cart" },
  { domain: "hbjb.tech", badges: [{ label: "SALE", tone: "mint" }, { label: "+0.00%", tone: "blue" }], oldPrice: "$50.72/yr", price: "$7.22", addToCartLabel: "Add to cart", info: true },
  { domain: "hbjb.llc", badges: [{ label: "-17.27%", tone: "blue" }], oldPrice: "$34.16/yr", price: "$10.35", addToCartLabel: "Add to cart" },
  { domain: "hbjb.online", badges: [{ label: "ONE PER HOUSEHOLD", tone: "mint" }, { label: "+0.00%", tone: "blue" }], oldPrice: "$28.46/yr", price: "$0.98", addToCartLabel: "Add to cart", info: true },
  { domain: "hbjb.live", badges: [{ label: "-14.37%", tone: "blue" }], oldPrice: "$25.88/yr", price: "$2.07", addToCartLabel: "Add to cart" },
  { domain: "hbjb.fyi", badges: [{ label: "+16.72%", tone: "amber" }], price: "$5.18", addToCartLabel: "Add to cart" },
];

const TLD_PRICING_ROWS: TldPricingRow[] = [
  { tld: ".com", register: "$8.88 /year", renew: "$9.98 /year", icannFee: "$0.20 /year", transfer: "$9.48 /year", protected: true },
  { tld: ".net", register: "$8.88 /year", renew: "$9.98 /year", icannFee: "$0.20 /year", transfer: "$9.48 /year", protected: true },
  { tld: ".org", register: "$6.48 /year", renew: "$9.80 /year", icannFee: "$0.20 /year", transfer: "$9.50 /year", protected: true },
  { tld: ".info", register: "$4.20 /year", renew: "$18.60 /year", icannFee: "$0.20 /year", transfer: "$9.99 /year" },
  { tld: ".xyz", register: "$1.99 /year", renew: "$13.20 /year", icannFee: "$0.20 /year", transfer: "$10.50 /year" },
];

const BEAST_TLD_CATEGORIES: BeastCategory[] = [
  { id: "popular", label: "Popular", options: [".com", ".net", ".org", ".io", ".ai"] },
  { id: "adult", label: "Adult", options: [".xxx", ".adult", ".sex"] },
  { id: "beauty", label: "Beauty", options: [".beauty", ".salon", ".style"] },
  { id: "colours", label: "Colours", options: [".blue", ".red", ".pink"] },
  { id: "commerce", label: "Commerce", options: [".shop", ".store", ".market"] },
  { id: "community", label: "Community", options: [".club", ".community", ".social"] },
  { id: "education", label: "Education", options: [".edu", ".academy", ".school"] },
  { id: "finance", label: "Finance", options: [".finance", ".money", ".capital"] },
  { id: "food-drink", label: "Food & Drink", options: [".cafe", ".bar", ".restaurant"] },
  { id: "geographic", label: "Geographic", options: [".asia", ".africa", ".europe"] },
  { id: "healthcare", label: "Healthcare", options: [".health", ".care", ".clinic"] },
];

const defaultBeastState: BeastState = {
  tldSearch: "",
  keywords: [],
  selectedTlds: [],
  prefixTags: [],
  suffixTags: [],
  minPrice: "0",
  maxPrice: "1000000",
  useDomainHacks: false,
  dropLastVowel: false,
  pluralizeNouns: false,
  hidePremiums: false,
  hideUnavailables: false,
  prefixSuffix: false,
};

const marketplaceBadgeToneClass: Record<NonNullable<DomainMarketplaceRow["badges"]>[number]["tone"], string> = {
  blue: "bg-indigo-200 text-indigo-800",
  mint: "bg-emerald-200 text-emerald-900",
  amber: "bg-amber-200 text-amber-900",
  gray: "bg-slate-300 text-slate-700",
};

type BeastGeneratedRow = DomainMarketplaceRow & {
  premium: boolean;
  available: boolean;
};

function sanitizeKeyword(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function pluralizeToken(token: string) {
  if (!token) return token;
  if (token.endsWith("y")) return `${token.slice(0, -1)}ies`;
  if (token.endsWith("s")) return `${token}es`;
  return `${token}s`;
}

function hashSeed(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function buildBeastResults(state: BeastState, draftKeyword: string): BeastGeneratedRow[] {
  const draft = draftKeyword.trim();
  const rawKeywords = Array.from(new Set([...state.keywords, ...(draft ? [draft] : [])]));
  const baseKeywords = rawKeywords.map(sanitizeKeyword).filter(Boolean);
  const tokens = baseKeywords.length ? baseKeywords : ["name", "cadre"];

  const transformedTokens = tokens.map((token) => {
    let next = token;
    if (state.dropLastVowel && /[aeiou]$/i.test(next)) next = next.slice(0, -1);
    if (state.pluralizeNouns) next = pluralizeToken(next);
    if (state.useDomainHacks) next = next.replace(/er/g, "r").replace(/oo/g, "u");
    return next || token;
  });

  const tldPool = state.selectedTlds.length ? state.selectedTlds : BEAST_TLD_CATEGORIES[0].options;
  const prefixes = state.prefixSuffix && state.prefixTags.length ? state.prefixTags : [""];
  const suffixes = state.prefixSuffix && state.suffixTags.length ? state.suffixTags : [""];
  const minPrice = Number(state.minPrice) || 0;
  const maxPrice = Number(state.maxPrice) || Number.MAX_SAFE_INTEGER;

  const rows: BeastGeneratedRow[] = [];
  const seen = new Set<string>();

  for (const token of transformedTokens) {
    for (const prefix of prefixes) {
      for (const suffix of suffixes) {
        for (const tld of tldPool) {
          const left = `${sanitizeKeyword(prefix)}${token}${sanitizeKeyword(suffix)}`.replace(/\s+/g, "");
          if (!left) continue;
          const domain = `${left}${tld}`;
          if (seen.has(domain)) continue;
          seen.add(domain);

          const seed = hashSeed(domain);
          const premium = seed % 5 === 0;
          const available = seed % 7 !== 0;
          const newPriceValue = Number(((seed % 8900) / 100 + 1).toFixed(2));
          const oldPriceValue = Number((newPriceValue * (1.12 + (seed % 5) / 10)).toFixed(2));
          const discountValue = Number((((oldPriceValue - newPriceValue) / oldPriceValue) * 100).toFixed(2));

          if (newPriceValue < minPrice || newPriceValue > maxPrice) continue;
          if (state.hidePremiums && premium) continue;
          if (state.hideUnavailables && !available) continue;

          const badges: NonNullable<DomainMarketplaceRow["badges"]> = [];
          if (premium) badges.push({ label: "PREMIUM", tone: "amber" });
          badges.push({
            label: `${discountValue > 0 ? "-" : "+"}${Math.abs(discountValue).toFixed(2)}%`,
            tone: "blue",
          });

          rows.push({
            domain,
            badges,
            oldPrice: available ? `$${oldPriceValue.toFixed(2)}/yr` : undefined,
            price: available ? `$${newPriceValue.toFixed(2)}` : undefined,
            addToCartLabel: available ? "Add to cart" : undefined,
            registeredLabel: available ? undefined : "Unavailable",
            info: available ? seed % 3 === 0 : false,
            premium,
            available,
          });
        }
      }
    }
  }

  return rows.sort((a, b) => a.domain.localeCompare(b.domain)).slice(0, 80);
}

function getActiveTab(value: string | null): DomainSearchTab {
  if (value === "pricing" || value === "beast" || value === "domains") {
    return value;
  }
  return "domains";
}

function DomainMarketplaceRowItem({ item }: { item: DomainMarketplaceRow }) {
  return (
    <article className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--hv-landing-border)] px-4 py-3 md:grid-cols-[1fr_auto] md:items-center ml-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="hvx-landing-heading text-xl font-medium tracking-tight text-[var(--hv-landing-text)] sm:text-2xl">{item.domain}</p>
        {item.badges?.map((badge) => (
          <span
            key={`${item.domain}-${badge.label}`}
            className={`cursor-pointer rounded-full px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-wide sm:px-2.5 sm:py-1 ${marketplaceBadgeToneClass[badge.tone]}`}
          >
            {badge.label}
          </span>
        ))}
      </div>

      {item.price ? (
        <div className="flex items-center justify-between gap-3 md:justify-end">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="hvx-landing-heading text-xl font-bold leading-none text-[var(--hv-landing-text)] sm:text-2xl">{item.price}</p>
            {item.oldPrice ? <span className="text-sm text-slate-500 line-through">{item.oldPrice}</span> : null}
            {item.info ? <i className="fas fa-circle-info text-sm text-slate-500" aria-hidden /> : null}
          </div>
          <button
            type="button"
            aria-label={item.addToCartLabel || "Add to cart"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[var(--hv-brand)] transition-colors duration-200 hover:bg-slate-200 md:hidden"
          >
            <i className="fas fa-cart-plus" aria-hidden />
          </button>
          <button
            type="button"
            className="hidden cursor-pointer rounded-full bg-slate-100 px-5 py-2.5 text-base font-bold text-[var(--hv-brand)] transition-colors duration-200 hover:bg-slate-200 md:inline-flex md:items-center"
          >
            <i className="fas fa-cart-plus mr-2" aria-hidden />
            {item.addToCartLabel || "Add to cart"}
          </button>
        </div>
      ) : (
        <div className="text-sm font-semibold uppercase tracking-wide text-slate-500 md:text-right">
          {item.registeredLabel || "Registered"}
        </div>
      )}
    </article>
  );
}

function PricingDesktopRow({ row }: { row: TldPricingRow }) {
  return (
    <article className="hidden grid-cols-[1.1fr_1fr_1fr_1fr_1fr] items-center border-b border-[var(--hv-landing-border)] py-4 lg:grid">
      <div className="flex items-center gap-2">
        <p className="hvx-landing-heading text-2xl font-semibold leading-none text-[var(--hv-landing-text)]">{row.tld}</p>
        {row.protected ? <i className="far fa-shield text-slate-500" aria-hidden /> : null}
      </div>
      <div>
        <p className="text-sm text-slate-500">Register</p>
        <p className="mt-1 text-[1rem] font-bold leading-none text-[var(--hv-landing-text)]">{row.register}</p>
      </div>
      <div>
        <p className="text-sm text-slate-500">Renew</p>
        <p className="mt-1 text-[1rem] font-bold leading-none text-[var(--hv-landing-text)]">{row.renew}</p>
      </div>
      <div>
        <p className="text-sm text-slate-500">ICANN fee</p>
        <p className="mt-1 text-[1rem] font-bold leading-none text-[var(--hv-landing-text)]">{row.icannFee}</p>
      </div>
      <div>
        <p className="text-sm text-slate-500">Transfer</p>
        <p className="mt-1 text-[1rem] font-bold leading-none text-[var(--hv-landing-text)]">{row.transfer}</p>
      </div>
    </article>
  );
}

function PricingMobileRow({ row }: { row: TldPricingRow }) {
  return (
    <article className="rounded-2xl border border-[var(--hv-landing-border)] bg-white p-4 lg:hidden">
      <div className="mb-3 flex items-center gap-2">
        <p className="hvx-landing-heading text-xl font-semibold text-[var(--hv-landing-text)]">{row.tld}</p>
        {row.protected ? <i className="far fa-shield text-slate-500" aria-hidden /> : null}
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <p className="text-slate-500">Register</p>
          <p className="text-[1rem] font-bold text-[var(--hv-landing-text)]">{row.register}</p>
        </div>
        <div>
          <p className="text-slate-500">Renew</p>
          <p className="text-[1rem] font-bold text-[var(--hv-landing-text)]">{row.renew}</p>
        </div>
        <div>
          <p className="text-slate-500">ICANN fee</p>
          <p className="text-[1rem] font-bold text-[var(--hv-landing-text)]">{row.icannFee}</p>
        </div>
        <div>
          <p className="text-slate-500">Transfer</p>
          <p className="text-[1rem] font-bold text-[var(--hv-landing-text)]">{row.transfer}</p>
        </div>
      </div>
    </article>
  );
}

function BeastCategoryRow({
  category,
  expanded,
  onToggle,
  selectedTlds,
  onToggleTld,
  onToggleCategorySelect,
}: {
  category: BeastCategory;
  expanded: boolean;
  onToggle: () => void;
  selectedTlds: string[];
  onToggleTld: (tld: string) => void;
  onToggleCategorySelect: (categoryId: string, checked: boolean) => void;
}) {
  const allSelected = category.options.every((option) => selectedTlds.includes(option));

  return (
    <div className="border-b border-[var(--hv-landing-border)] py-3">
      <div
        className="flex w-full cursor-pointer items-center justify-between gap-3 text-left"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onToggle();
          }
        }}
      >
        <div className="flex items-center gap-3 text-base font-medium text-[var(--hv-landing-text)]">
          <input
            type="checkbox"
            checked={allSelected}
            onClick={(event) => event.stopPropagation()}
            onChange={(event) => onToggleCategorySelect(category.id, event.target.checked)}
            className="h-4 w-4 cursor-pointer rounded border border-slate-300"
          />
          {category.label}
        </div>
        <span className="p-1" aria-hidden>
          <i className={`fas ${expanded ? "fa-chevron-up" : "fa-chevron-down"} text-sm text-slate-500`} aria-hidden />
        </span>
      </div>
      {expanded ? (
        <div className="mt-3 flex flex-wrap gap-2 pl-7">
          {category.options.map((option) => {
            const isSelected = selectedTlds.includes(option);
            return (
              <button
                key={`${category.id}-${option}`}
                type="button"
                onClick={() => onToggleTld(option)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${isSelected
                  ? "bg-[var(--hv-brand)] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

function BeastEmptyState() {
  return (
    <div className="flex min-h-[360px] items-center justify-center rounded-3xl bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,163,184,0.18),transparent_55%)] p-8 text-center">
      <div>
        <h3 className="hvx-landing-heading text-3xl font-bold tracking-tight text-[var(--hv-landing-text)] sm:text-4xl">
          Type some keywords to get started
        </h3>
        <p className="mt-3 text-base text-slate-500 sm:text-lg">
          We will show you some domain suggestions based on your search
        </p>
      </div>
    </div>
  );
}

function BeastResultsPanel({
  rows,
  generated,
  generating,
}: {
  rows: BeastGeneratedRow[];
  generated: boolean;
  generating: boolean;
}) {
  if (!generated) {
    return <BeastEmptyState />;
  }

  if (generating) {
    return (
      <div className="flex min-h-[360px] items-center justify-center rounded-3xl bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,163,184,0.18),transparent_55%)] p-8 text-center">
        <p className="text-base font-semibold text-slate-600 sm:text-lg">Generating domain ideas...</p>
      </div>
    );
  }

  if (!rows.length) {
    return (
      <div className="flex min-h-[360px] items-center justify-center rounded-3xl bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,163,184,0.18),transparent_55%)] p-8 text-center">
        <div>
          <h3 className="hvx-landing-heading text-2xl font-bold tracking-tight text-[var(--hv-landing-text)] sm:text-3xl">
            No matches for this option set
          </h3>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Adjust filters or broaden your TLD and price range, then generate again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,163,184,0.12),transparent_55%)] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="hvx-landing-heading text-lg font-bold text-[var(--hv-landing-text)]">
          Generated results ({rows.length})
        </h3>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Refine with options and re-apply</p>
      </div>
      <div className="space-y-3">
        {rows.map((row) => (
          <DomainMarketplaceRowItem key={`beast-${row.domain}`} item={row} />
        ))}
      </div>
    </div>
  );
}

function BeastOptionsPanel({
  beastState,
  setBeastState,
  expandedCategories,
  setExpandedCategories,
  onClear,
  onApply,
}: {
  beastState: BeastState;
  setBeastState: React.Dispatch<React.SetStateAction<BeastState>>;
  expandedCategories: string[];
  setExpandedCategories: React.Dispatch<React.SetStateAction<string[]>>;
  onClear: () => void;
  onApply: () => void;
}) {
  const [visibleCategoryCount, setVisibleCategoryCount] = useState(6);
  const [prefixInput, setPrefixInput] = useState("");
  const [suffixInput, setSuffixInput] = useState("");

  const addTag = (value: string, key: "prefixTags" | "suffixTags", clearInput: () => void) => {
    const next = value.trim();
    if (!next) return;
    setBeastState((prev) => ({
      ...prev,
      [key]: prev[key].includes(next) ? prev[key] : [...prev[key], next],
    }));
    clearInput();
  };

  const toggleCategory = (id: string) => {
    setExpandedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleTld = (tld: string) => {
    setBeastState((prev) => ({
      ...prev,
      selectedTlds: prev.selectedTlds.includes(tld)
        ? prev.selectedTlds.filter((item) => item !== tld)
        : [...prev.selectedTlds, tld],
    }));
  };

  const toggleCategorySelect = (categoryId: string, checked: boolean) => {
    const category = BEAST_TLD_CATEGORIES.find((item) => item.id === categoryId);
    if (!category) return;

    setBeastState((prev) => {
      if (checked) {
        return {
          ...prev,
          selectedTlds: Array.from(new Set([...prev.selectedTlds, ...category.options])),
        };
      }

      return {
        ...prev,
        selectedTlds: prev.selectedTlds.filter((tld) => !category.options.includes(tld)),
      };
    });
  };

  const filteredCategories = BEAST_TLD_CATEGORIES.filter((category) => {
    const keyword = beastState.tldSearch.trim().toLowerCase();
    if (!keyword) return true;
    return (
      category.label.toLowerCase().includes(keyword) ||
      category.options.some((option) => option.toLowerCase().includes(keyword))
    );
  });
  const visibleCategories = filteredCategories.slice(0, visibleCategoryCount);
  const hasMoreCategories = filteredCategories.length > visibleCategoryCount;

  const transformActiveCount = [
    beastState.useDomainHacks,
    beastState.dropLastVowel,
    beastState.pluralizeNouns,
    beastState.hidePremiums,
    beastState.hideUnavailables,
  ].filter(Boolean).length;

  return (
    <div className="rounded-3xl bg-transparent">
      <div className="flex items-center justify-between border-b border-[var(--hv-landing-border)] pb-4">
        <h3 className="hvx-landing-heading text-lg font-bold text-[var(--hv-landing-text)]">Options</h3>
        <button
          type="button"
          onClick={() => {
            setPrefixInput("");
            setSuffixInput("");
            onClear();
          }}
          className="cursor-pointer text-sm font-semibold text-[var(--hv-brand)] hover:opacity-80"
        >
          Clear all
        </button>
      </div>

      <div className="pt-4">
        <div className="mb-4 flex flex-wrap gap-2">
          {beastState.selectedTlds.length ? (
            <button
              type="button"
              onClick={() => setBeastState((prev) => ({ ...prev, selectedTlds: [] }))}
              className="inline-flex cursor-pointer items-center rounded-full bg-slate-200 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-slate-700"
              aria-label="Clear selected TLDs"
            >
              {beastState.selectedTlds.length} TLDS
              <i className="fas fa-times ml-1.5 text-[10px]" aria-hidden />
            </button>
          ) : null}
          {transformActiveCount ? (
            <button
              type="button"
              onClick={() =>
                setBeastState((prev) => ({
                  ...prev,
                  useDomainHacks: false,
                  dropLastVowel: false,
                  pluralizeNouns: false,
                  hidePremiums: false,
                  hideUnavailables: false,
                }))
              }
              className="inline-flex cursor-pointer items-center rounded-full bg-slate-200 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-slate-700"
              aria-label="Clear transform filters"
            >
              {transformActiveCount} TRANSFORM
              <i className="fas fa-times ml-1.5 text-[10px]" aria-hidden />
            </button>
          ) : null}
        </div>

        <h4 className="text-lg font-bold text-[var(--hv-landing-text)]">TLD&apos;s</h4>

        <button
          type="button"
          onClick={() => setExpandedCategories((prev) => (prev.length ? [] : ["popular"]))}
          className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-200 px-4 py-2 text-sm font-bold text-[var(--hv-landing-text)]"
        >
          {expandedCategories.length ? "Show less" : "Show more"}
          <i className={`fas ${expandedCategories.length ? "fa-chevron-down" : "fa-chevron-right"} text-xs`} aria-hidden />
        </button>

        <div className="mt-3 flex h-11 items-center rounded-xl border border-[var(--hv-landing-border)] bg-white px-3">
          <i className="fas fa-magnifying-glass text-slate-500" aria-hidden />
          <input
            value={beastState.tldSearch}
            onChange={(event) => setBeastState((prev) => ({ ...prev, tldSearch: event.target.value }))}
            placeholder="Search for 1000+ TLDs"
            className="h-full w-full bg-transparent px-2 text-base text-[var(--hv-landing-text)] outline-none"
          />
          {beastState.tldSearch ? (
            <button
              type="button"
              onClick={() => setBeastState((prev) => ({ ...prev, tldSearch: "" }))}
              className="text-slate-500 transition-colors duration-200 hover:text-slate-700"
              aria-label="Clear beast TLD search"
            >
              <i className="fas fa-circle-xmark" aria-hidden />
            </button>
          ) : null}
        </div>

        {expandedCategories.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {beastState.selectedTlds.map((chip) => {
              const isSelected = beastState.selectedTlds.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => toggleTld(chip)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold transition-colors duration-200 ${isSelected ? "bg-indigo-200 text-[var(--hv-brand)]" : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                    }`}
                >
                  {chip}
                  <i className="fas fa-times ml-1.5 text-xs" aria-hidden />
                </button>
              );
            })}
          </div>
        ) : null}

        {expandedCategories.length ? (
          <div className="mt-4">
            {visibleCategories.map((category) => (
              <BeastCategoryRow
                key={category.id}
                category={category}
                expanded={expandedCategories.includes(category.id)}
                onToggle={() => toggleCategory(category.id)}
                selectedTlds={beastState.selectedTlds}
                onToggleTld={toggleTld}
                onToggleCategorySelect={toggleCategorySelect}
              />
            ))}
            {hasMoreCategories ? (
              <button
                type="button"
                onClick={() => setVisibleCategoryCount((prev) => prev + 6)}
                className="mt-3 w-full cursor-pointer text-center text-sm font-semibold text-[var(--hv-landing-text)]"
              >
                Show more categories
              </button>
            ) : null}
          </div>
        ) : null}



        <div className="mt-6 border-y border-[var(--hv-landing-border)] py-5">
          <h4 className="text-xl font-bold text-[var(--hv-landing-text)]">Price Range</h4>
          <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
            <input
              type="number"
              inputMode="numeric"
              value={beastState.minPrice}
              onChange={(event) => setBeastState((prev) => ({ ...prev, minPrice: event.target.value }))}
              className="h-11 rounded-xl border border-[var(--hv-landing-border)] bg-white px-3 text-base text-[var(--hv-landing-text)]"
              placeholder="0"
            />
            <span className="text-lg text-slate-500">to</span>
            <input
              type="number"
              inputMode="numeric"
              value={beastState.maxPrice}
              onChange={(event) => setBeastState((prev) => ({ ...prev, maxPrice: event.target.value }))}
              className="h-11 rounded-xl border border-[var(--hv-landing-border)] bg-white px-3 text-base text-[var(--hv-landing-text)]"
              placeholder="1000000"
            />
          </div>
        </div>

        <div className="border-b border-[var(--hv-landing-border)] py-5">
          <h4 className="text-xl font-bold text-[var(--hv-landing-text)]">Transform</h4>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { label: "Use domain hacks", key: "useDomainHacks" as const },
              { label: "Hide premiums", key: "hidePremiums" as const },
              { label: "Drop last vowel", key: "dropLastVowel" as const },
              { label: "Hide unavailables", key: "hideUnavailables" as const },
              { label: "Pluralize nouns", key: "pluralizeNouns" as const },
            ].map((item) => (
              <label key={item.key} className="flex cursor-pointer items-center gap-2 text-base text-[var(--hv-landing-text)]">
                <input
                  type="checkbox"
                  checked={beastState[item.key]}
                  onChange={(event) =>
                    setBeastState((prev) => ({ ...prev, [item.key]: event.target.checked }))
                  }
                  className="h-4 w-4 cursor-pointer rounded border-slate-300"
                />
                {item.label}
                <i className="fas fa-circle-info text-xs text-slate-500" aria-hidden />
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between py-5">
          <h4 className="text-xl font-bold text-[var(--hv-landing-text)]">Prefix &amp; Suffix</h4>
          <button
            type="button"
            onClick={() => setBeastState((prev) => ({ ...prev, prefixSuffix: !prev.prefixSuffix }))}
            className="flex cursor-pointer items-center gap-2"
            aria-pressed={beastState.prefixSuffix}
          >
            <span className="text-base text-slate-500">{beastState.prefixSuffix ? "On" : "Off"}</span>
            <span
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${beastState.prefixSuffix ? "bg-[var(--hv-brand)]" : "bg-slate-300"
                }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white transition-transform ${beastState.prefixSuffix ? "translate-x-6" : "translate-x-1"
                  }`}
              />
            </span>
          </button>
        </div>
        {beastState.prefixSuffix ? (
          <div className="mb-4 grid grid-cols-1 gap-2">
            <div className="rounded-lg border border-[var(--hv-landing-border)] bg-white p-2">
              <div className="flex min-h-8 flex-wrap items-center gap-1.5">
                {beastState.prefixTags.map((tag) => (
                  <button
                    key={`prefix-${tag}`}
                    type="button"
                    onClick={() =>
                      setBeastState((prev) => ({
                        ...prev,
                        prefixTags: prev.prefixTags.filter((item) => item !== tag),
                      }))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                  >
                    {tag}
                    <i className="fas fa-times text-[10px]" aria-hidden />
                  </button>
                ))}
                <input
                  value={prefixInput}
                  onChange={(event) => setPrefixInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === ",") {
                      event.preventDefault();
                      addTag(prefixInput, "prefixTags", () => setPrefixInput(""));
                    }
                  }}
                  placeholder="Prefix (press Enter)"
                  className="h-8 min-w-[140px] flex-1 bg-transparent px-1 text-sm text-[var(--hv-landing-text)] outline-none"
                />
              </div>
            </div>
            <div className="rounded-lg border border-[var(--hv-landing-border)] bg-white p-2">
              <div className="flex min-h-8 flex-wrap items-center gap-1.5">
                {beastState.suffixTags.map((tag) => (
                  <button
                    key={`suffix-${tag}`}
                    type="button"
                    onClick={() =>
                      setBeastState((prev) => ({
                        ...prev,
                        suffixTags: prev.suffixTags.filter((item) => item !== tag),
                      }))
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                  >
                    {tag}
                    <i className="fas fa-times text-[10px]" aria-hidden />
                  </button>
                ))}
                <input
                  value={suffixInput}
                  onChange={(event) => setSuffixInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === ",") {
                      event.preventDefault();
                      addTag(suffixInput, "suffixTags", () => setSuffixInput(""));
                    }
                  }}
                  placeholder="Suffix (press Enter)"
                  className="h-8 min-w-[140px] flex-1 bg-transparent px-1 text-sm text-[var(--hv-landing-text)] outline-none"
                />
              </div>
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={onApply}
          className="sticky bottom-4 mt-2 w-full cursor-pointer rounded-full bg-[var(--hv-brand)] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Apply options
        </button>
      </div>
    </div>
  );
}

function BeastSearchBar({
  keywords,
  onGenerate,
  onRemoveKeyword,
  onClear,
  inputValue,
  onInputChange,
}: {
  keywords: string[];
  onGenerate: () => void;
  onRemoveKeyword: (keyword: string) => void;
  onClear: () => void;
  inputValue: string;
  onInputChange: (value: string) => void;
}) {
  const hasInput = inputValue.trim().length > 0;
  return (
    <>
      <div className="mt-4">
        <label htmlFor="beast-search-input" className="sr-only">
          Beast Mode keywords
        </label>
        <div className="flex h-14 items-center rounded-full border border-[var(--hv-landing-border)] bg-white px-4 sm:h-16">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pr-2">
            {keywords.map((keyword) => (
              <button
                key={`kw-${keyword}`}
                type="button"
                onClick={() => onRemoveKeyword(keyword)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700"
                aria-label={`Remove keyword ${keyword}`}
              >
                {keyword}
                <i className="fas fa-times text-[10px]" aria-hidden />
              </button>
            ))}
            <input
              id="beast-search-input"
              value={inputValue}
              onChange={(event) => onInputChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onGenerate();
                }
              }}
              placeholder="Enter up to 1,000 domains or keywords to get started"
              className="h-full min-w-[180px] flex-1 bg-transparent px-2 text-base text-[var(--hv-landing-text)] outline-none placeholder:text-slate-500 sm:text-lg"
            />
          </div>
          {hasInput || keywords.length ? (
            <button
              type="button"
              onClick={onClear}
              className="mr-2 text-slate-500 transition-colors duration-200 hover:text-slate-700"
              aria-label="Clear beast search"
            >
              <i className="fas fa-circle-xmark" aria-hidden />
            </button>
          ) : null}
          <button type="button" className="mr-2 text-slate-600" aria-label="Edit keywords">
            <i className="far fa-pen-to-square" aria-hidden />
          </button>
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--hv-brand)] px-4 text-white"
            aria-label="Submit beast query"
          >
            <span className="hidden text-base font-semibold sm:inline">Generate</span>
            <i className="fas fa-arrow-right" aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-[2rem] bg-[#dfe3f1] px-6 py-6 sm:px-7">
        <p className="flex items-center gap-3 text-base font-semibold text-slate-700 sm:text-lg">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2f77d4] text-white">
            <i className="fas fa-exclamation" aria-hidden />
          </span>
          Start typing above to search for a domain name.
        </p>
      </div>
    </>
  );
}

export default function DomainSearchExperience() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("query") ?? "");
  const [pricingTldQuery, setPricingTldQuery] = useState("");
  const [beastState, setBeastState] = useState<BeastState>(defaultBeastState);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["popular"]);
  const [beastDraftKeyword, setBeastDraftKeyword] = useState("");
  const [beastResults, setBeastResults] = useState<BeastGeneratedRow[]>([]);
  const [beastGenerated, setBeastGenerated] = useState(false);
  const [beastGenerating, setBeastGenerating] = useState(false);

  const activeTab = getActiveTab(searchParams.get("tab"));
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    setQuery(searchParams.get("query") ?? "");
  }, [searchParams]);

  const updateParams = (next: { tab?: DomainSearchTab; query?: string }) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next.tab) params.set("tab", next.tab);
    if (typeof next.query === "string") params.set("query", next.query);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const filteredSuggestedRows = useMemo(() => {
    if (!hasQuery) return [];
    const normalized = query.trim().toLowerCase();
    return SUGGESTED_DOMAIN_ROWS.filter((item) => item.domain.toLowerCase().includes(normalized));
  }, [hasQuery, query]);

  const filteredAllDomainRows = useMemo(() => {
    if (!hasQuery) return [];
    const normalized = query.trim().toLowerCase();
    return ALL_DOMAIN_ROWS.filter((item) => item.domain.toLowerCase().includes(normalized));
  }, [hasQuery, query]);

  const filteredPricingRows = useMemo(() => {
    const keyword = pricingTldQuery.trim().toLowerCase();
    if (!keyword) return TLD_PRICING_ROWS;
    return TLD_PRICING_ROWS.filter((row) => row.tld.toLowerCase().includes(keyword));
  }, [pricingTldQuery]);

  const clearBeastOptions = () => {
    setBeastState(defaultBeastState);
    setExpandedCategories(["popular"]);
    setBeastDraftKeyword("");
    setBeastResults([]);
    setBeastGenerated(false);
    setBeastGenerating(false);
    setQuery("");
    updateParams({ query: "" });
  };

  const runBeastGeneration = (incomingDraft = beastDraftKeyword.trim()) => {
    const normalizedDraft = incomingDraft.trim();
    const nextKeywords = normalizedDraft
      ? Array.from(new Set([...beastState.keywords, normalizedDraft]))
      : beastState.keywords;
    const nextState = { ...beastState, keywords: nextKeywords };

    setBeastGenerating(true);
    setBeastGenerated(true);
    setBeastState(nextState);
    setBeastResults(buildBeastResults(nextState, normalizedDraft));
    setBeastGenerating(false);

    if (normalizedDraft) {
      setQuery(normalizedDraft);
      updateParams({ query: normalizedDraft });
      setBeastDraftKeyword("");
    } else if (nextKeywords.length) {
      setQuery(nextKeywords[nextKeywords.length - 1]);
      updateParams({ query: nextKeywords[nextKeywords.length - 1] });
    }
  };

  const removeBeastKeyword = (keyword: string) => {
    setBeastState((prev) => ({ ...prev, keywords: prev.keywords.filter((item) => item !== keyword) }));
  };

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(148,163,184,0.18),transparent_45%)]" />

      <div className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-transparent p-1">
          <div className="flex flex-wrap gap-6 border-b border-[var(--hv-landing-border)] pb-3">
            {TAB_OPTIONS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => updateParams({ tab: tab.id })}
                className={`cursor-pointer border-b-2 pb-3 text-base font-bold transition-colors duration-200 ${activeTab === tab.id
                  ? "border-[var(--hv-brand)] text-[var(--hv-landing-text)]"
                  : "border-transparent text-slate-500 hover:text-slate-700"
                  }`}
              >
                <i className={`${tab.iconClass} mr-2 text-lg ${activeTab === tab.id ? "text-emerald-500" : "text-slate-400"}`} aria-hidden />
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "beast" ? (
            <div>
              <BeastSearchBar
                keywords={beastState.keywords}
                inputValue={beastDraftKeyword}
                onInputChange={setBeastDraftKeyword}
                onGenerate={() => runBeastGeneration()}
                onRemoveKeyword={removeBeastKeyword}
                onClear={() => {
                  setBeastDraftKeyword("");
                  setBeastState((prev) => ({ ...prev, keywords: [] }));
                  setBeastResults([]);
                  setBeastGenerated(false);
                  setBeastGenerating(false);
                  setQuery("");
                  updateParams({ query: "" });
                }}
              />

              <div className="mt-8 grid gap-8 lg:grid-cols-[420px_1fr]">
                <BeastOptionsPanel
                  beastState={beastState}
                  setBeastState={setBeastState}
                  expandedCategories={expandedCategories}
                  setExpandedCategories={setExpandedCategories}
                  onClear={clearBeastOptions}
                  onApply={() => runBeastGeneration()}
                />
                <BeastResultsPanel rows={beastResults} generated={beastGenerated} generating={beastGenerating} />
              </div>
            </div>
          ) : (
            <>
              <div className="mt-4">
                <label htmlFor="domain-search-input" className="sr-only">
                  Search domain name
                </label>
                <div className="flex h-14 items-center rounded-full border border-[var(--hv-landing-border)] bg-white px-4 sm:h-16">
                  <i className="fas fa-magnifying-glass text-slate-500" aria-hidden />
                  <input
                    id="domain-search-input"
                    value={query}
                    onChange={(event) => {
                      const nextValue = event.target.value;
                      setQuery(nextValue);
                      updateParams({ query: nextValue });
                    }}
                    placeholder="Search for a domain name here..."
                    className="h-full w-full bg-transparent px-3 text-base text-[var(--hv-landing-text)] outline-none placeholder:text-slate-500 sm:text-lg"
                  />
                  {query ? (
                    <button
                      type="button"
                      className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors duration-200 hover:bg-slate-200 hover:text-slate-700"
                      onClick={() => {
                        setQuery("");
                        updateParams({ query: "" });
                      }}
                      aria-label="Clear search"
                    >
                      <i className="fas fa-times text-sm" aria-hidden />
                    </button>
                  ) : null}
                </div>
              </div>

              {activeTab === "pricing" ? (
                <div className="mt-6">
                  <div className="rounded-[2rem] bg-[#e5e7eb] px-6 py-5">
                    <p className="flex flex-wrap items-center gap-2 text-xl font-bold text-slate-600 sm:text-2xl">
                      <i className="fas fa-circle-xmark" aria-hidden />
                      {query || "hello"}.com
                      <span className="cursor-pointer rounded-full bg-slate-300 px-2 py-1 text-xs font-bold uppercase tracking-wide">REGISTERED IN 1997</span>
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex h-10 w-full max-w-[220px] items-center rounded-xl border border-[var(--hv-landing-border)] bg-white px-3">
                        <i className="fas fa-magnifying-glass text-slate-500" aria-hidden />
                        <input
                          value={pricingTldQuery}
                          onChange={(event) => setPricingTldQuery(event.target.value)}
                          placeholder="Search a TLD"
                          className="h-full w-full bg-transparent px-2 text-sm text-[var(--hv-landing-text)] outline-none"
                        />
                        {pricingTldQuery ? (
                          <button
                            type="button"
                            onClick={() => setPricingTldQuery("")}
                            className="text-slate-500 transition-colors duration-200 hover:text-slate-700"
                            aria-label="Clear TLD search"
                          >
                            <i className="fas fa-circle-xmark" aria-hidden />
                          </button>
                        ) : null}
                      </div>
                      <button type="button" className="cursor-pointer rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-[var(--hv-landing-text)] transition-colors duration-200 hover:bg-slate-300">
                        <i className="fas fa-sliders mr-2" aria-hidden />
                        Refine
                      </button>
                    </div>
                    <button type="button" className="cursor-pointer rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-[var(--hv-landing-text)] transition-colors duration-200 hover:bg-slate-300">
                      <i className="fas fa-sliders mr-2" aria-hidden />
                      Price Range
                    </button>
                  </div>

                  <div className="mt-6 space-y-3 lg:space-y-0">
                    {filteredPricingRows.map((row) => (
                      <div key={row.tld}>
                        <PricingDesktopRow row={row} />
                        <PricingMobileRow row={row} />
                      </div>
                    ))}
                  </div>
                </div>
              ) : !hasQuery ? (
                <div className="mt-6 rounded-[2rem] bg-[#dfe3f1] px-6 py-6 sm:px-7">
                  <p className="flex items-center gap-3 text-base font-semibold text-slate-700 sm:text-lg">
                    <i className="fas fa-circle-exclamation" aria-hidden />
                    Start typing above to search for a domain name.
                  </p>
                </div>
              ) : (
                <div className="mt-6">
                  <div className="rounded-[2rem] bg-[#e5e7eb] px-6 py-5">
                    <p className="flex flex-wrap items-center gap-2 text-xl font-bold text-slate-600 sm:text-2xl">
                      <i className="fas fa-circle-xmark" aria-hidden />
                      {query}.com
                      <span className="cursor-pointer rounded-full bg-slate-300 px-2 py-1 text-xs font-bold uppercase tracking-wide">REGISTERED IN 2008</span>
                    </p>
                  </div>

                  <div className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-emerald-200 px-3 py-1.5 text-[0.75rem] font-bold text-emerald-900">
                    <i className="fas fa-check" aria-hidden />
                    TRUSTED SEARCH
                  </div>

                  <div className="mt-7">
                    <h2 className="hvx-landing-heading text-[1rem] font-bold text-[var(--hv-landing-text)]">Suggested</h2>
                    <div className="mt-3 space-y-3">
                      {(filteredSuggestedRows.length ? filteredSuggestedRows : SUGGESTED_DOMAIN_ROWS).map((item) => (
                        <DomainMarketplaceRowItem key={`suggested-${item.domain}`} item={item} />
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <h2 className="hvx-landing-heading text-[1rem] font-bold text-[var(--hv-landing-text)]">All results</h2>
                    <button
                      type="button"
                      className="cursor-pointer rounded-full bg-slate-200 px-4 py-2 text-sm font-semibold text-[var(--hv-landing-text)] transition-colors duration-200 hover:bg-slate-300"
                    >
                      <i className="fas fa-sliders mr-2" aria-hidden />
                      Refine
                    </button>
                  </div>

                  <div className="mt-4 space-y-3">
                    {(filteredAllDomainRows.length ? filteredAllDomainRows : ALL_DOMAIN_ROWS).map((item) => (
                      <DomainMarketplaceRowItem key={`all-${item.domain}`} item={item} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
