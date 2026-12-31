import { type ReactNode } from 'react';
import {
  ArrowDown,
  Clock,
  DoorOpen,
  Lock,
  MessageSquareText,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
  RotateCcw,
} from 'lucide-react';
import type { ProjectKind } from '@/data/content';

function BrowserFrame({
  children,
  url,
  title,
  label,
}: {
  children: ReactNode;
  url?: string;
  title?: string;
  label: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-lifted"
    >
      <div className="flex items-center gap-3 border-b border-border-subtle bg-bg-elevated/70 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="flex flex-1 items-center justify-center gap-1.5 rounded-md bg-white px-3 py-1 text-[11px] font-medium text-text-muted ring-1 ring-border-subtle">
          {url && <Lock size={10} />}
          {url ?? title}
        </div>
        <span className="w-10" />
      </div>
      <div className="p-3 sm:p-5">{children}</div>
    </div>
  );
}

const TALLY_ROWS = [
  { bank: 'HDFC', merchant: 'Swiggy', category: 'Food', amount: '−₹428', credit: false },
  { bank: 'ICICI', merchant: 'UPI · rent', category: 'Housing', amount: '−₹18,500', credit: false },
  { bank: 'Federal', merchant: 'Salary · ACME', category: 'Income', amount: '+₹85,000', credit: true },
  { bank: 'SBI', merchant: 'HPCL', category: 'Transport', amount: '−₹2,140', credit: false },
];

const TALLY_MONTHS = [
  { m: 'Apr', debit: 62, credit: 88 },
  { m: 'May', debit: 70, credit: 88 },
  { m: 'Jun', debit: 55, credit: 92 },
  { m: 'Jul', debit: 78, credit: 88 },
  { m: 'Aug', debit: 60, credit: 95 },
  { m: 'Sep', debit: 48, credit: 100 },
];

function TallyMockup() {
  return (
    <BrowserFrame
      url="tally.nuential.com/dashboard"
      label="Tally dashboard with sample data: a bank SMS turned into a categorised transaction"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium text-text-muted">Sample data</p>
            <p className="font-display text-base font-semibold text-text-heading">Dashboard</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            SMS sync on
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Income', value: '₹85,000', tone: 'text-emerald-700' },
            { label: 'Spent', value: '₹21,068', tone: 'text-rose-700' },
            { label: 'Net', value: '₹63,932', tone: 'text-text-heading' },
          ].map((card) => (
            <div key={card.label} className="rounded-xl border border-border-subtle bg-bg-base p-2.5">
              <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted">
                {card.label}
              </p>
              <p className={`mt-1 font-display text-sm font-bold sm:text-base ${card.tone}`}>
                {card.value}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
            Incoming bank SMS · HDFC
          </p>
          <p className="mt-1.5 rounded-lg bg-white px-3 py-2 font-mono text-[10.5px] leading-relaxed text-text-body ring-1 ring-emerald-100">
            Spent Rs.428.00 on SWIGGY via UPI on 23-Sep-26. A/c XX1234.
          </p>
          <div className="my-1.5 flex justify-center text-emerald-600">
            <ArrowDown size={14} />
          </div>
          <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-emerald-100">
            <span className="text-xs font-semibold text-text-heading">Swiggy</span>
            <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-medium text-orange-700">
              Food
            </span>
            <span className="font-display text-xs font-bold text-rose-600">−₹428</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5 sm:gap-3">
          <div className="space-y-1.5 sm:col-span-3">
            {TALLY_ROWS.map((row) => (
              <div
                key={row.merchant}
                className="flex items-center gap-2 rounded-lg border border-border-subtle px-2.5 py-1.5"
              >
                <span className="w-11 shrink-0 rounded bg-bg-elevated px-1 py-0.5 text-center text-[9px] font-bold text-text-body">
                  {row.bank}
                </span>
                <span className="flex-1 truncate text-[11px] font-medium text-text-heading">
                  {row.merchant}
                </span>
                <span
                  className={`font-display text-[11px] font-bold ${
                    row.credit ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {row.amount}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col rounded-lg border border-border-subtle p-2.5 sm:col-span-2">
            <p className="text-[10px] font-medium text-text-muted">Monthly flow</p>
            <div className="mt-2 flex flex-1 items-end gap-1.5">
              {TALLY_MONTHS.map((bar) => (
                <div key={bar.m} className="flex flex-1 flex-col items-center gap-1">
                  <div className="flex h-12 w-full items-end gap-[2px] sm:h-16">
                    <div
                      className="flex-1 rounded-t-sm bg-emerald-400"
                      style={{ height: `${bar.credit}%` }}
                    />
                    <div
                      className="flex-1 rounded-t-sm bg-rose-300"
                      style={{ height: `${bar.debit}%` }}
                    />
                  </div>
                  <span className="text-[8px] text-text-muted">{bar.m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

const LEADS = [
  { name: 'Diya Nair', city: 'Bengaluru', source: 'Referral', reason: 'Wants it soon' },
  { name: 'Meera Patel', city: 'Pune', source: 'Referral', reason: '6 of 14 past Referral enquiries bought' },
  { name: 'Saanvi Gupta', city: 'Ahmedabad', source: 'Google', reason: 'Bought from you before' },
  { name: 'Reyansh Menon', city: 'Mumbai', source: 'Walk-in', reason: 'Walk-in enquiries usually buy more often' },
  { name: 'Shaurya Pillai', city: 'Kochi', source: 'Instagram', reason: 'Recent enquiry' },
] as const;

function LeadScoreMockup() {
  return (
    <BrowserFrame
      url="leadscore.nuential.com"
      label="Illustration of LeadScore with sample data: today’s list of people to contact, each with a reason"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className="font-display text-sm font-semibold text-text-heading">Who to message today</p>
          <span className="text-[11px] font-medium text-text-muted">0 of {LEADS.length} done</span>
        </div>

        <div className="overflow-hidden rounded-xl border border-border-subtle">
          {LEADS.map((lead) => (
            <div
              key={lead.name}
              className="flex items-center gap-3 border-b border-border-subtle px-3 py-2.5 last:border-b-0"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-text-heading">
                  {lead.name}
                  <span className="ml-1.5 font-normal text-text-muted">
                    {lead.source}, {lead.city}
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-text-body">{lead.reason}</p>
              </div>
              <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700">
                <MessageSquareText size={12} />
                <span className="hidden sm:inline">WhatsApp</span>
              </span>
              <Phone size={13} className="shrink-0 text-text-muted" />
            </div>
          ))}
        </div>

        <p className="text-center text-[11px] text-text-muted">
          Sample data. The order learns from what sold for you before.
        </p>
      </div>
    </BrowserFrame>
  );
}

const STORE_PRODUCTS = [
  { name: 'Tripod Pleated Table Lamp', category: 'Lighting', image: '/work/store/tripod-lamp.webp' },
  { name: 'Boho Wall Art Set of 3', category: 'Wall', image: '/work/store/boho-wall-art.webp' },
  { name: 'Chai Biscuit Scented Candle', category: 'Decor', image: '/work/store/chai-candle.webp' },
];

function StoreMockup() {
  return (
    <BrowserFrame
      url="store.nuential.com"
      label="Nuential Store home page with wall art, lighting and decor"
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="font-display text-base font-bold tracking-tight text-text-heading">
            Nuential
          </span>
          <div className="hidden gap-3 text-[11px] font-medium text-text-body sm:flex">
            <span>Wall</span>
            <span>Lighting</span>
            <span>Decor</span>
            <span>Soft & floor</span>
          </div>
          <ShoppingBag size={15} className="text-text-heading" />
        </div>

        <div className="relative h-36 overflow-hidden rounded-xl sm:h-40">
          <img
            src="/work/store/banner.webp"
            alt="Bedroom styled with pastel wall art and string lights"
            width={960}
            height={540}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute bottom-3 left-4">
            <p className="font-display text-lg font-semibold text-white">A room you want to stay in</p>
            <span className="mt-1.5 inline-block bg-white px-3 py-1 text-[10px] font-semibold text-text-heading">
              Explore the collection
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {STORE_PRODUCTS.map((product) => (
            <div key={product.name} className="group/product">
              <div className="aspect-square overflow-hidden rounded-lg bg-bg-elevated">
                <img
                  src={product.image}
                  alt={product.name}
                  width={480}
                  height={480}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/product:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="mt-1.5 text-[9.5px] font-medium uppercase tracking-wider text-product-store">
                {product.category}
              </p>
              <p className="line-clamp-2 text-[11px] font-semibold leading-snug text-text-heading">
                {product.name}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 divide-x divide-border-subtle rounded-lg border border-border-subtle bg-bg-base text-[9.5px] font-medium text-text-body">
          <span className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:flex-row">
            <Truck size={11} className="shrink-0" /> Pan-India delivery
          </span>
          <span className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:flex-row">
            <RotateCcw size={11} className="shrink-0" /> 7-day returns
          </span>
          <span className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:flex-row">
            <ShieldCheck size={11} className="shrink-0" /> UPI & cards
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}

const PARCEL_HOURS = [
  { hour: '7 am to 8 am', doors: 2 },
  { hour: '6 pm to 7 pm', doors: 4 },
  { hour: '7 pm to 8 pm', doors: 6, picked: true },
  { hour: '8 pm to 9 pm', doors: 3 },
];

// Windows of the drawn tower that are lit: one per door that picked the same hour.
const LIT_WINDOWS = [2, 5, 11, 12, 16, 21];
const OWN_WINDOW = 12;

function ParcelTower() {
  return (
    <svg viewBox="0 0 150 196" className="h-full max-h-52 w-full" preserveAspectRatio="xMidYMax meet">
      <path d="M0 196v-78h24v-16h22v94zM108 196V80h20v18h22v98z" fill="#24170C" opacity=".18" />
      <path d="M66 8h18v14H66zM74 0h2v9h-2z" fill="#24170C" />
      <path d="M26 20h98v176H26z" fill="#24170C" />
      {Array.from({ length: 24 }, (_, i) => (
        <rect
          key={i}
          x={35 + (i % 4) * 21.5}
          y={30 + Math.floor(i / 4) * 21}
          width="15"
          height="13"
          rx="1.5"
          fill={i === OWN_WINDOW ? '#FF5169' : LIT_WINDOWS.includes(i) ? '#FFE58A' : '#4A3019'}
        />
      ))}
      <path d="M64 168h22v28H64z" fill="#E3A557" />
      <path d="M74 168h2v28h-2z" fill="#24170C" />
      <path d="M96 178h22v18H96z" fill="#D99B51" />
      <path d="M105 178h4v18h-4z" fill="#C81D3A" />
    </svg>
  );
}

function ParcelDeskMockup() {
  return (
    <BrowserFrame
      title="Parcel Desk"
      label="Preview of Parcel Desk with sample data: a resident picks the hour a parcel comes to the door"
    >
      <div className="space-y-3">
        <div className="rounded-xl bg-[#E3A557] px-3 pt-3 text-[#24170C] sm:px-4 sm:pt-4">
          <p className="text-[11px] font-medium">Sample data · Flat B-1204</p>
          <p className="mt-0.5 font-display text-base font-bold leading-snug sm:text-lg">
            A parcel is waiting. When are you home?
          </p>
          <div className="mt-3 grid grid-cols-[1.5fr_1fr] gap-3 sm:gap-4">
            <div className="space-y-1.5 pb-3 sm:pb-4">
              {PARCEL_HOURS.map((slot) => (
                <div
                  key={slot.hour}
                  className={`rounded-md px-2.5 py-1.5 ${
                    slot.picked ? 'bg-[#24170C] text-white' : 'bg-white/35'
                  }`}
                >
                  <p className="text-[11px] font-semibold">{slot.hour}</p>
                  <p className="text-[10px]">
                    {slot.doors} doors{slot.picked ? ', including yours' : ' in Tower B'}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex items-end">
              <ParcelTower />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle px-3 py-2.5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-text-heading">Coming to your door</p>
            <p className="text-[10px] text-text-muted">Today, 7 pm to 8 pm</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[10px] text-text-muted">Door code</p>
            <p className="font-display text-lg font-bold leading-none tracking-[0.12em] text-text-heading">
              4827
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-border-subtle rounded-lg border border-border-subtle bg-bg-base text-[9.5px] font-medium text-text-body">
          <span className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:flex-row">
            <Package size={11} className="shrink-0" /> Desk takes it in
          </span>
          <span className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:flex-row">
            <Clock size={11} className="shrink-0" /> You pick the hour
          </span>
          <span className="flex flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:flex-row">
            <DoorOpen size={11} className="shrink-0" /> Runner brings it
          </span>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function ProjectMockup({ kind }: { kind: ProjectKind }) {
  switch (kind) {
    case 'tally':
      return <TallyMockup />;
    case 'leadscore':
      return <LeadScoreMockup />;
    case 'store':
      return <StoreMockup />;
    case 'parcel':
      return <ParcelDeskMockup />;
    default: {
      const unreachable: never = kind;
      return unreachable;
    }
  }
}
