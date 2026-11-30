"use client";

import { useEffect, useMemo, useState } from "react";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { getDemoData } from "@/data/loadDemoData";
import { BarChart, LineChart } from "@/lib/dashboardCharts";
import { fillTemplate } from "@/lib/dashboardBadges";
import type { ResultWeekRow } from "@/types/demo";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { SCOREBOARD_CHANNELS } from "@/types/dashboard-modules";

function Kpi({
  label,
  value,
  sub,
  variant,
}: {
  label: string;
  value: string;
  sub: string;
  variant?: "green" | "accent";
}) {
  return (
    <div className="kpi">
      <div className="kpi-label">{label}</div>
      <div className={`kpi-val${variant ? ` ${variant}` : ""}`}>{value}</div>
      <div className="kpi-sub">{sub}</div>
    </div>
  );
}

function CoachLine({ tag, text, cls }: { tag: string; text: string; cls: string }) {
  return (
    <div className="coach-line">
      <b className={cls}>{tag}</b>
      <span>{text}</span>
    </div>
  );
}

export function ScoreboardScreen() {
  const { state, setStatePersisted, toast, currentExample, hydrated } = useDashboard();
  const exId = getActiveExampleId(state);
  const data = getDemoData();
  const [form, setForm] = useState({
    week: "",
    vis: "",
    sig: "",
    cus: "",
    hrs: "",
    top: SCOREBOARD_CHANNELS[0] as string,
  });

  useEffect(() => {
    if (!hydrated) return;
    if (state.results[exId]?.length) return;
    const mode = state.mode[exId] === "b" ? "results2" : "results";
    const seed = JSON.parse(JSON.stringify(data[mode][exId])) as ResultWeekRow[];
    setStatePersisted((prev) => ({
      ...prev,
      results: { ...prev.results, [exId]: seed },
    }));
  }, [hydrated, exId, state.results, state.mode, data, setStatePersisted]);

  const rows = useMemo(() => state.results[exId] ?? [], [state.results, exId]);

  const stats = useMemo(() => {
    const totals = rows.reduce(
      (a, r) => ({
        v: a.v + r.visitors,
        s: a.s + r.signups,
        c: a.c + r.customers,
        h: a.h + r.hours,
      }),
      { v: 0, s: 0, c: 0, h: 0 },
    );
    const conv = totals.v ? (totals.s / totals.v) * 100 : 0;
    const byCh: Record<string, { signups: number; hours: number; weeks: number }> = {};
    rows.forEach((r) => {
      if (!byCh[r.top]) byCh[r.top] = { signups: 0, hours: 0, weeks: 0 };
      byCh[r.top].signups += r.signups;
      byCh[r.top].hours += r.hours;
      byCh[r.top].weeks += 1;
    });
    const channels = Object.keys(byCh).sort((a, b) => byCh[b].signups - byCh[a].signups);
    const best = channels[0] ?? "your top channel";
    const worst =
      channels.length > 1
        ? channels
            .slice()
            .reverse()
            .find((c) => byCh[c].weeks >= 2 && byCh[c].signups < byCh[best].signups) ?? channels[channels.length - 1]
        : null;
    const mid = channels.length > 2 ? channels[1] : null;
    const bestPct = totals.s ? Math.round(((byCh[best]?.signups ?? 0) / totals.s) * 100) : 0;
    return { totals, conv, byCh, best, worst, mid, bestPct };
  }, [rows]);

  const productName = (state.setup?.productName || currentExample?.productName) ?? "Demo";

  function exportCsv() {
    const head = "week,visitors,signups,customers,hours,top_channel";
    const lines = rows.map((r) => [r.week, r.visitors, r.signups, r.customers, r.hours, r.top].join(","));
    const blob = new Blob([`${head}\n${lines.join("\n")}`], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nextlane-results.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast("CSV exported");
  }

  function toggleScenario() {
    setStatePersisted((prev) => {
      const nextMode = prev.mode[exId] === "b" ? "a" : "b";
      const key = nextMode === "b" ? "results2" : "results";
      const seed = JSON.parse(JSON.stringify(data[key][exId])) as ResultWeekRow[];
      queueMicrotask(() =>
        toast(`New scenario loaded: ${nextMode === "b" ? "spread too thin" : "focused channels"}`),
      );
      return {
        ...prev,
        mode: { ...prev.mode, [exId]: nextMode },
        results: { ...prev.results, [exId]: seed },
      };
    });
  }

  function addRow() {
    const week = form.week.trim() || `Week ${rows.length + 1}`;
    const row: ResultWeekRow = {
      week,
      visitors: parseInt(form.vis, 10) || 0,
      signups: parseInt(form.sig, 10) || 0,
      customers: parseInt(form.cus, 10) || 0,
      hours: parseInt(form.hrs, 10) || 0,
      top: form.top,
    };
    setStatePersisted((prev) => ({
      ...prev,
      results: { ...prev.results, [exId]: [...(prev.results[exId] ?? []), row] },
    }));
    toast("Week logged — coach updated");
    setForm({ week: "", vis: "", sig: "", cus: "", hrs: "", top: form.top });
  }

  function deleteRow(index: number) {
    setStatePersisted((prev) => {
      const next = [...(prev.results[exId] ?? [])];
      next.splice(index, 1);
      return { ...prev, results: { ...prev.results, [exId]: next } };
    });
  }

  const labels = rows.map((r) => r.week.replace("Week ", "W"));

  return (
    <>
      <ScreenHead
        kicker="Feature 09"
        title="Growth tracker & AI coach"
        lede="Log visitors, signups and hours each week. The coach reads your numbers and tells you exactly what to do more of, keep testing, and stop."
        actions={
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button type="button" className="btn btn-soft btn-sm" onClick={toggleScenario}>
              Run new analysis
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={exportCsv}>
              Export CSV
            </button>
          </div>
        }
      />
      <NoteBanner kind="info">
        Pre-loaded with simulated results for <b>{productName}</b>. Add your own weekly rows and the coach recalculates
        instantly.
      </NoteBanner>

      <div className="kpi-grid">
        <Kpi label="Total visitors" value={stats.totals.v.toLocaleString()} sub={`${rows.length} weeks logged`} />
        <Kpi
          label="Total signups"
          value={stats.totals.s.toLocaleString()}
          sub={`${stats.totals.c} became customers`}
          variant="accent"
        />
        <Kpi
          label="Conversion"
          value={`${stats.conv.toFixed(1)}%`}
          sub="signup rate, all weeks"
          variant={stats.conv >= 3 ? "green" : undefined}
        />
        <Kpi
          label="Best channel"
          value={stats.best}
          sub={`${stats.byCh[stats.best]?.signups ?? 0} signups in ${stats.byCh[stats.best]?.hours ?? 0}h`}
        />
      </div>

      <div className="coach-box">
        <div className="coach-head">AI coach — week {rows.length} recommendation</div>
        <CoachLine
          tag="Do more"
          cls="cm-do"
          text={fillTemplate(data.coach.doMore, {
            best: stats.best,
            pct: stats.bestPct,
            hours: stats.byCh[stats.best]?.hours,
          })}
        />
        <CoachLine
          tag="Keep testing"
          cls="cm-test"
          text={
            stats.mid
              ? fillTemplate(data.coach.keepTesting, { mid: stats.mid })
              : "Keep logging weekly — one more week of data and the coach can separate winners from noise."
          }
        />
        <CoachLine
          tag="Stop or pause"
          cls="cm-stop"
          text={
            stats.worst
              ? fillTemplate(data.coach.stop, {
                  worst: stats.worst,
                  weeks: stats.byCh[stats.worst]?.weeks,
                  signups: stats.byCh[stats.worst]?.signups,
                  best: stats.best,
                })
              : "Nothing to stop yet — you are still focused on few channels. Good."
          }
        />
        <div className="coach-conv">
          {stats.conv < 3
            ? fillTemplate(data.coach.convLow, { conv: stats.conv.toFixed(1) })
            : fillTemplate(data.coach.convGood, { conv: stats.conv.toFixed(1) })}
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="chart-card">
          <h3>Signups per week</h3>
          <div className="chart-sub">Are your weekly actions compounding?</div>
          <div className="chart-wrap">
            <BarChart labels={labels} values={rows.map((r) => r.signups)} />
          </div>
        </div>
        <div className="chart-card">
          <h3>Visitors per week</h3>
          <div className="chart-sub">Traffic trend across your logged weeks</div>
          <div className="chart-wrap">
            <LineChart labels={labels} values={rows.map((r) => r.visitors)} />
          </div>
        </div>
      </div>

      <div className="subhead">Weekly log</div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>Week</th>
              <th>Visitors</th>
              <th>Signups</th>
              <th>Customers</th>
              <th>Hours</th>
              <th>Top channel</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={`${r.week}-${i}`}>
                <td className="strong">{r.week}</td>
                <td>{r.visitors.toLocaleString()}</td>
                <td>{r.signups}</td>
                <td>{r.customers}</td>
                <td>{r.hours}</td>
                <td>
                  <span className="badge badge-accent">{r.top}</span>
                </td>
                <td>
                  <button type="button" className="row-del" title="Remove row" onClick={() => deleteRow(i)}>
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <h3 style={{ fontSize: "0.95rem", marginBottom: 12 }}>Log this week</h3>
        <div className="input-row" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <div className="field">
            <label htmlFor="lg-week">Week label</label>
            <input
              id="lg-week"
              className="input"
              placeholder={`Week ${rows.length + 1}`}
              value={form.week}
              onChange={(e) => setForm((f) => ({ ...f, week: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="lg-vis">Visitors</label>
            <input
              id="lg-vis"
              className="input"
              type="number"
              min={0}
              placeholder="350"
              value={form.vis}
              onChange={(e) => setForm((f) => ({ ...f, vis: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="lg-sig">Signups</label>
            <input
              id="lg-sig"
              className="input"
              type="number"
              min={0}
              placeholder="28"
              value={form.sig}
              onChange={(e) => setForm((f) => ({ ...f, sig: e.target.value }))}
            />
          </div>
        </div>
        <div className="input-row" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          <div className="field">
            <label htmlFor="lg-cus">Customers</label>
            <input
              id="lg-cus"
              className="input"
              type="number"
              min={0}
              value={form.cus}
              onChange={(e) => setForm((f) => ({ ...f, cus: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="lg-hrs">Hours worked</label>
            <input
              id="lg-hrs"
              className="input"
              type="number"
              min={0}
              value={form.hrs}
              onChange={(e) => setForm((f) => ({ ...f, hrs: e.target.value }))}
            />
          </div>
          <div className="field">
            <label htmlFor="lg-top">Top channel</label>
            <select
              id="lg-top"
              className="select"
              value={form.top}
              onChange={(e) => setForm((f) => ({ ...f, top: e.target.value }))}
            >
              {SCOREBOARD_CHANNELS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="field" style={{ display: "flex", alignItems: "flex-end" }}>
            <button type="button" className="btn btn-primary btn-block" onClick={addRow}>
              Add row
            </button>
          </div>
        </div>
      </div>
    </>
  );
}