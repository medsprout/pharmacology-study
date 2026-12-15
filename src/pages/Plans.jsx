import { useState } from "react";
import { Check, Crown, Lock, Minus, Receipt, ShieldCheck } from "lucide-react";
import { lectureById } from "../data/index.js";
import { FEATURES, PAYMENTS_ENABLED, PREMIUM_LECTURES, PRICES, currentPlan } from "../data/plans.js";
import { Modal, Segmented } from "../components/ui.jsx";
import { EmptyState, PageHeader, SectionHeader } from "../components/campus.jsx";

function Mark({ v, dark }) {
  if (v === true) return <Check size={17} strokeWidth={2.6} className={dark ? "text-mint" : "text-primary"} aria-label="Included" />;
  if (v === "planned") return <span className={`chip ${dark ? "bg-butter/15 text-butter" : "chip-locked"} !py-0.5`}>Planned</span>;
  return <Minus size={17} className="opacity-35" aria-label="Not included" />;
}

function Price({ value, period }) {
  return value ? (
    <p className="mt-4 flex items-baseline gap-1">
      <span className="text-[2.2rem] leading-none font-bold tracking-[-0.03em]">{value}</span>
      <span className="text-[0.85rem] opacity-70">/{period === "annual" ? "year" : "month"}</span>
    </p>
  ) : (
    <p className="mt-4 text-[1.1rem] font-bold">Price not announced</p>
  );
}

export default function Plans() {
  const [period, setPeriod] = useState("annual");
  const [info, setInfo] = useState(false);
  const plan = currentPlan();
  const locked = PREMIUM_LECTURES.map((id) => lectureById[id]).filter(Boolean);

  return (
    <div className="space-y-7">
      <PageHeader kicker="MedSprout Premium" title="Plans and billing" sub="Everything in MedSprout is free today. Premium will add new material on top; nothing you use now will be taken away." />

      <section className="surface animate-rise grid gap-4 p-5 sm:grid-cols-3 sm:p-6" aria-label="Subscription status">
        <div>
          <p className="field-label">Current plan</p>
          <p className="mt-1 flex items-center gap-2 text-[1.15rem] font-bold">
            {plan.label} <span className="chip chip-done !py-0.5">Active</span>
          </p>
        </div>
        <div>
          <p className="field-label">Renewal</p>
          <p className="mt-1 text-[0.95rem] font-semibold">Free plans do not renew or expire</p>
        </div>
        <div>
          <p className="field-label">Payment method</p>
          <p className="mt-1 text-[0.95rem] font-semibold">None on file</p>
        </div>
      </section>

      <section aria-labelledby="compare">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="compare" className="h-section">
            Compare plans
          </h2>
          <Segmented
            label="Billing period"
            value={period}
            onChange={setPeriod}
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "annual", label: "Annual" },
            ]}
          />
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="surface flex flex-col p-6 sm:p-7" aria-labelledby="free-h">
            <div className="flex items-center justify-between">
              <h3 id="free-h" className="h-card">
                Free
              </h3>
              <span className="chip chip-done">Your plan</span>
            </div>
            <p className="mt-1 text-[0.88rem] text-muted">The complete pharmacology course.</p>
            <p className="mt-4 text-[2.2rem] leading-none font-bold tracking-[-0.03em]">Free</p>
            <ul className="mt-6 space-y-3 border-t border-base-content/8 pt-5">
              {FEATURES.map((f) => (
                <li key={f.label} className="flex items-center justify-between gap-4 text-[0.9rem]">
                  <span className={f.free ? "" : "text-faint"}>{f.label}</span>
                  <Mark v={f.free} />
                </li>
              ))}
            </ul>
            <button type="button" disabled className="btn mt-7">
              Current plan
            </button>
          </article>

          <article className="relative flex flex-col overflow-hidden rounded-[1.5rem] bg-frame p-6 text-frame-content sm:p-7" aria-labelledby="premium-h">
            <span className="pointer-events-none absolute -top-12 -right-12 size-48 rounded-full bg-butter/10" aria-hidden="true" />
            <div className="relative flex items-center justify-between">
              <h3 id="premium-h" className="h-card flex items-center gap-2">
                <Crown size={18} className="text-butter" aria-hidden="true" /> Premium
              </h3>
              <span className="chip bg-frame-content/10 text-frame-content">{period === "annual" ? "Billed yearly" : "Billed monthly"}</span>
            </div>
            <p className="frame-muted relative mt-1 text-[0.88rem]">Everything in Free, plus new material as it is built.</p>
            <div className="relative">
              <Price value={PRICES[period]} period={period} />
            </div>
            <ul className="relative mt-6 space-y-3 border-t border-frame-content/10 pt-5">
              {FEATURES.map((f) => (
                <li key={f.label} className="flex items-center justify-between gap-4 text-[0.9rem]">
                  <span>{f.label}</span>
                  <Mark v={f.premium} dark />
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => setInfo(true)} className="relative mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-frame-content font-semibold text-frame transition-transform active:scale-[0.98]">
              {PAYMENTS_ENABLED ? "Upgrade to Premium" : "Premium is not on sale yet"}
            </button>
          </article>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="surface p-5 sm:p-6" aria-labelledby="access">
          <SectionHeader id="access" title="Premium content" />
          {locked.length ? (
            <ul className="space-y-2">
              {locked.map((l) => (
                <li key={l.id} className="flex items-center gap-2 text-[0.9rem]">
                  <Lock size={14} className="text-butter-ink" aria-hidden="true" /> {l.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="flex items-start gap-2.5 text-[0.9rem]">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              No lecture requires Premium. Lectures marked Premium in the future will show a lock and stay readable to Premium members only.
            </p>
          )}
        </section>

        <section className="surface p-5 sm:p-6" aria-labelledby="history">
          <SectionHeader id="history" title="Transaction history" />
          <EmptyState icon={Receipt} title="No payments">
            Payments appear here only after the payment provider confirms them.
          </EmptyState>
        </section>
      </div>

      <Modal open={info} onClose={() => setInfo(false)} title="Premium is not on sale yet">
        <div className="space-y-4 p-5 text-[0.92rem] leading-relaxed">
          <p>MedSprout does not take payments yet, so nothing can be charged and no card details are asked for.</p>
          <ol className="space-y-2.5">
            {[
              ["Checkout", "Opens on the payment provider's secure page, not inside MedSprout."],
              ["Confirmation", "Your plan changes only after the provider confirms the payment."],
              ["Receipt", "The payment then appears in your transaction history."],
            ].map(([h, d], i) => (
              <li key={h} className="flex gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mint text-[0.75rem] font-bold text-mint-ink">{i + 1}</span>
                <span>
                  <span className="font-semibold">{h}.</span> {d}
                </span>
              </li>
            ))}
          </ol>
          <button type="button" className="btn btn-ink w-full" onClick={() => setInfo(false)}>
            Got it
          </button>
        </div>
      </Modal>
    </div>
  );
}
