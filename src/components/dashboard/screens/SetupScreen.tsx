"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AnalyzingOverlay } from "@/components/dashboard/ui/AnalyzingOverlay";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { getDemoData } from "@/data/loadDemoData";
import type { SetupFormState } from "@/types/dashboard";
import { resolveExampleIdFromSetup } from "@/lib/dashboardExample";
import type { ExampleId } from "@/types/demo";

const BUSINESS_TYPES = ["SaaS", "E-commerce", "Service", "Course", "App"] as const;
const BUDGET_OPTS = [
  { value: "Free", label: "Free - $0 only" },
  { value: "$0-100", label: "$0-100" },
  { value: "$100-500", label: "$100-500" },
  { value: "$500+", label: "$500+" },
] as const;

export function SetupScreen() {
  const router = useRouter();
  const { state, setStatePersisted, setExample, toast, currentExample } = useDashboard();
  const examples = useMemo(() => getDemoData().examples, []);
  const ex = currentExample ?? examples[0];
  const saved = state.setup && state.setup.exampleId === state.ex ? state.setup : null;

  const [analyzing, setAnalyzing] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const [form, setForm] = useState(() => ({
    productName: saved?.productName ?? ex.productName,
    site: saved?.site ?? ex.site,
    description: saved?.description ?? ex.description,
    customer: saved?.customer ?? ex.customer,
    price: saved?.price ?? ex.price,
    businessType: saved?.businessType ?? ex.businessType,
    budget: saved?.budget ?? ex.budget,
    hours: saved?.hours ?? ex.hours,
  }));

  function pickExample(id: ExampleId) {
    if (id === state.ex) return;
    setExample(id);
    const next = examples.find((e) => e.id === id) ?? ex;
    setForm({
      productName: next.productName,
      site: next.site,
      description: next.description,
      customer: next.customer,
      price: next.price,
      businessType: next.businessType,
      budget: next.budget,
      hours: next.hours,
    });
    toast('Example loaded — press "Analyze my product"');
  }

  function runAnalysis() {
    const name = form.productName.trim();
    const desc = form.description.trim();
    const customer = form.customer.trim();
    const price = form.price.trim();
    const nextErrors = {
      name: !name,
      desc: !desc,
      customer: !customer,
      price: !price,
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const exampleId = resolveExampleIdFromSetup(state, {
      productName: name,
      site: form.site,
    });

    const setup: SetupFormState = {
      exampleId,
      productName: name,
      description: desc,
      customer,
      price,
      businessType: form.businessType,
      budget: form.budget,
      hours: Number(form.hours),
      site: form.site.trim(),
    };

    setStatePersisted((prev) => ({ ...prev, setup, ex: exampleId }));
    setAnalyzing(true);
  }

  return (
    <>
      <ScreenHead
        kicker="Step 1 of 5 — Foundation"
        title="Describe your product"
        lede="The analyzer matches channels, buyers and copy to your price point and audience. No signup, no backend — everything stays in your browser."
      />
      <NoteBanner kind="info">
        Loading an example swaps the whole dashboard to that product&apos;s simulated data. Your own edits here are
        saved locally.
      </NoteBanner>

      <div className="card">
        <div className="subhead" style={{ marginTop: 0 }}>
          Load an example (or edit below)
        </div>
        <div className="examples-row">
          {examples.map((x) => (
            <button
              key={x.id}
              type="button"
              className={`ex-chip${x.id === state.ex ? " active" : ""}`}
              onClick={() => pickExample(x.id)}
            >
              {x.productName}{" "}
              {x.id === "laxicon" || x.id === "svenskaflow" ? (
                <span className="badge badge-green" title={x.site}>
                  {x.site}
                </span>
              ) : null}
              <span className="badge badge-muted">{x.businessType}</span>
            </button>
          ))}
        </div>

        <div className="input-row">
          <div className="field">
            <label htmlFor="su-name">Product name</label>
            <input
              id="su-name"
              className="input"
              maxLength={60}
              value={form.productName}
              onChange={(e) => setForm((f) => ({ ...f, productName: e.target.value }))}
            />
            <div className={`error-text${errors.name ? " show" : ""}`}>Please enter a product name.</div>
          </div>
          <div className="field">
            <label htmlFor="su-site">Website (optional)</label>
            <input
              id="su-site"
              className="input"
              placeholder="yourapp.com"
              value={form.site}
              onChange={(e) => setForm((f) => ({ ...f, site: e.target.value }))}
            />
            <div className="hint">The real product would scan this page; the demo simulates it.</div>
          </div>
        </div>

        <div className="field">
          <label htmlFor="su-desc">One-sentence description</label>
          <textarea
            id="su-desc"
            className="textarea"
            rows={2}
            maxLength={280}
            value={form.description}
            onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          />
          <div className={`error-text${errors.desc ? " show" : ""}`}>
            A short description helps every module write better drafts.
          </div>
        </div>

        <div className="input-row">
          <div className="field">
            <label htmlFor="su-customer">Target customer</label>
            <input
              id="su-customer"
              className="input"
              maxLength={120}
              value={form.customer}
              onChange={(e) => setForm((f) => ({ ...f, customer: e.target.value }))}
            />
            <div className={`error-text${errors.customer ? " show" : ""}`}>Who exactly is this for?</div>
          </div>
          <div className="field">
            <label htmlFor="su-price">Price point</label>
            <input
              id="su-price"
              className="input"
              maxLength={40}
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            />
            <div className={`error-text${errors.price ? " show" : ""}`}>
              Needed to match channels to your budget.
            </div>
          </div>
        </div>

        <div className="input-row">
          <div className="field">
            <label htmlFor="su-type">Business type</label>
            <select
              id="su-type"
              className="select"
              value={form.businessType}
              onChange={(e) => setForm((f) => ({ ...f, businessType: e.target.value }))}
            >
              {BUSINESS_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="su-budget">Monthly marketing budget</label>
            <select
              id="su-budget"
              className="select"
              value={form.budget}
              onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            >
              {BUDGET_OPTS.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label>
            Time you can invest weekly: <span className="range-val">{form.hours} h</span>
          </label>
          <div className="range-wrap">
            <input
              type="range"
              id="su-hours"
              min={1}
              max={30}
              value={form.hours}
              onChange={(e) => setForm((f) => ({ ...f, hours: Number(e.target.value) }))}
            />
            <span className="hint" style={{ minWidth: 130 }}>
              1 = weekends only, 30 = full time
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20 }}>
          <button type="button" className="btn btn-primary btn-lg" onClick={runAnalysis}>
            {saved ? "Save & re-run analysis" : "Analyze my product"}
          </button>
          {saved ? (
            <Link href="/dashboard/audit" className="btn btn-ghost btn-lg no-underline hover:no-underline">
              Open dashboard
            </Link>
          ) : null}
        </div>
      </div>

      {analyzing ? (
        <AnalyzingOverlay
          onDone={() => {
            setAnalyzing(false);
            toast("Analysis ready — all data simulated");
            router.push("/dashboard/audit");
          }}
        />
      ) : null}
    </>
  );
}