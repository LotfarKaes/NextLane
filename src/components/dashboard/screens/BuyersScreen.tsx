"use client";

import { useState } from "react";
import { CopyBlock } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modBuyers } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { BUYER_STATUSES, type BuyerStatus } from "@/types/dashboard-modules";

export function BuyersScreen() {
  const { state, setStatePersisted, toast } = useDashboard();
  const exId = getActiveExampleId(state);
  const data = modBuyers(exId);
  const statuses = state.buyer[exId] ?? {};
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  function replyFor(postId: string, fallback: string) {
    return state.edits[exId]?.[postId] ?? fallback;
  }

  function setStatus(postId: string, value: BuyerStatus) {
    setStatePersisted((prev) => ({
      ...prev,
      buyer: {
        ...prev.buyer,
        [exId]: { ...(prev.buyer[exId] ?? {}), [postId]: value },
      },
    }));
    toast(`Marked as "${value}"`);
  }

  function startEdit(postId: string, text: string) {
    setEditing(postId);
    setDraft(text);
  }

  function saveEdit(postId: string) {
    const value = draft.trim() || data.posts.find((p) => p.id === postId)!.reply;
    setStatePersisted((prev) => ({
      ...prev,
      edits: {
        ...prev.edits,
        [exId]: { ...(prev.edits[exId] ?? {}), [postId]: value },
      },
    }));
    setEditing(null);
    toast("Reply saved locally");
  }

  return (
    <>
      <ScreenHead
        kicker="Feature 03"
        title="High-intent buyer & community finder"
        lede="People already asking for what you sell — with a helpful, non-spammy reply drafted for each. Answer first, link second."
      />
      <NoteBanner kind="warn">
        Simulated social listening. In the real product, posts are live; here they are realistic samples. Always read a
        thread before replying.
      </NoteBanner>

      <div className="subhead">{data.posts.length} posts matching your exact problem</div>
      <div className="stack">
        {data.posts.map((p) => {
          const st = (statuses[p.id] ?? "Found") as BuyerStatus;
          const reply = replyFor(p.id, p.reply);
          const isEditing = editing === p.id;

          return (
            <div key={p.id} className="card card-hover post-card">
              <div className="pc-meta">
                <span className="badge badge-accent">{p.platform}</span>
                <span className="chip">{p.where}</span>
                <span className={`badge ${p.intent === "High" ? "badge-green" : "badge-amber"}`}>{p.intent} intent</span>
                <span style={{ marginLeft: "auto", fontSize: "0.8rem", color: "var(--muted)" }}>{p.author}</span>
              </div>
              <div className="post-text">&ldquo;{p.text}&rdquo;</div>
              <div className="post-signal">
                <b>Why this fits:</b> {p.signal}
              </div>
              <div className="reply-wrap">
                <div className="reply-label">Suggested reply (non-spammy)</div>
                {!isEditing ? (
                  <CopyBlock text={reply} copyLabel="Copy reply" className="copy-block reply-block" />
                ) : (
                  <textarea
                    className="textarea reply-editor"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                )}
                <div className="post-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => (isEditing ? saveEdit(p.id) : startEdit(p.id, reply))}
                  >
                    {isEditing ? "Save edit" : "Edit before sending"}
                  </button>
                  <label className="hint" style={{ margin: "0 4px" }}>
                    Status
                  </label>
                  <select
                    className="select"
                    value={st}
                    onChange={(e) => setStatus(p.id, e.target.value as BuyerStatus)}
                  >
                    {BUYER_STATUSES.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}