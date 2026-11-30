"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modPlan } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";
import type { DashboardRoute } from "@/types/dashboard";

export function PlanScreen() {
  const { state, setStatePersisted, toast } = useDashboard();
  const exId = getActiveExampleId(state);
  const weeks = modPlan(exId);
  const taskMap = useMemo(() => state.tasks[exId] ?? {}, [state.tasks, exId]);

  const { totalTasks, doneTasks, daysDone } = useMemo(() => {
    const tasks = taskMap;
    const total = weeks.reduce((n, w) => n + w.days.reduce((m, d) => m + d.tasks.length, 0), 0);
    const done = Object.keys(tasks).filter((k) => tasks[k]).length;
    const days = weeks.reduce(
      (n, w) => n + w.days.filter((d) => d.tasks.every((t, i) => tasks[`${d.d}-${i}`])).length,
      0,
    );
    return { totalTasks: total, doneTasks: done, daysDone: days };
  }, [weeks, taskMap]);

  function toggleTask(key: string, dayNum: number, taskCount: number) {
    setStatePersisted((prev) => {
      const ex = prev.ex;
      const prevMap = prev.tasks[ex] ?? {};
      const nextChecked = !prevMap[key];
      const map = { ...prevMap, [key]: nextChecked };
      if (nextChecked) {
        const allDone = Array.from({ length: taskCount }, (_, i) => map[`${dayNum}-${i}`]).every(Boolean);
        if (allDone) queueMicrotask(() => toast("Day complete — keep the streak going"));
      }
      return { ...prev, tasks: { ...prev.tasks, [ex]: map } };
    });
  }

  const pct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <>
      <ScreenHead
        kicker="Feature 09"
        title="30-day daily action checklist"
        lede="The whole strategy broken into 2–3 small tasks per day. Small daily habits are what keep solo founders consistent until growth shows up."
      />

      <div className="plan-topbar">
        <div className="progress-big">
          <div className="pb-label">
            <span>
              {doneTasks} of {totalTasks} tasks done
            </span>
            <span>{daysDone} of 30 days complete</span>
          </div>
          <div className="progress-track">
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>
        <Link href="/dashboard/scoreboard" className="btn btn-soft no-underline hover:no-underline">
          Log weekly numbers
        </Link>
      </div>

      {weeks.map((w, wi) => {
        const daysDoneWeek = w.days.filter((d) => d.tasks.every((t, i) => taskMap[`${d.d}-${i}`])).length;
        return (
          <details key={w.week} className="week-block" open={wi === 0}>
            <summary>
              Week {w.week}{" "}
              <span className="wk-goal">
                {w.goal} — {daysDoneWeek}/{w.days.length} days done
              </span>
            </summary>
            <div className="week-days">
              {w.days.map((d) => {
                const allDone = d.tasks.every((t, i) => taskMap[`${d.d}-${i}`]);
                return (
                  <div key={d.d} className={`day-row${allDone ? " complete" : ""}`}>
                    <div className="day-label">
                      <b>Day {d.d}</b>
                      <span className="day-status">Day complete</span>
                    </div>
                    {d.tasks.map((t, i) => {
                      const key = `${d.d}-${i}`;
                      const checked = !!taskMap[key];
                      return (
                        <div key={key} className="task-row">
                          <label className="check-row" style={{ padding: 0 }}>
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleTask(key, d.d, d.tasks.length)}
                            />
                            <span className="check-box" aria-hidden>
                              ✓
                            </span>
                          </label>
                          <span className="task-text">{t.t}</span>
                          <span className="task-tags">
                            <span className="badge badge-muted">{t.ch}</span>
                            <span className="chip">{t.m}m</span>
                            {t.mod ? (
                              <Link href={`/dashboard/${t.mod as DashboardRoute}`} className="task-link">
                                Open module ↗
                              </Link>
                            ) : null}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}
    </>
  );
}