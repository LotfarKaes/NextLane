"use client";

import { CopyButton } from "@/components/dashboard/ui/CopyButton";
import { NoteBanner } from "@/components/dashboard/ui/NoteBanner";
import { ScreenHead } from "@/components/dashboard/ui/ScreenHead";
import { useDashboard } from "@/components/dashboard/DashboardProvider";
import { modLaunchPack } from "@/data/dashboardMod";
import { getActiveExampleId } from "@/lib/dashboardExample";
import { badgeClassFor } from "@/lib/dashboardBadges";

export function PackScreen() {
  const { state, setStatePersisted, toast } = useDashboard();
  const exId = getActiveExampleId(state);
  const p = modLaunchPack(exId);
  const checks = state.pack[exId] ?? {};

  const fullListing = `${p.taglines[0]}\n\n${p.shortDescription}\n\n${p.featureBullets.map((b) => `- ${b}`).join("\n")}`;

  function toggleCheck(dirName: string, index: number, dirChecklist: string[]) {
    setStatePersisted((prev) => {
      const ex = prev.ex;
      const arr = [...(prev.pack[ex]?.[dirName] ?? dirChecklist.map(() => false))];
      arr[index] = !arr[index];
      const done = arr.filter(Boolean).length;
      if (done === dirChecklist.length) {
        queueMicrotask(() => toast(`${dirName} checklist complete!`));
      }
      return {
        ...prev,
        pack: { ...prev.pack, [ex]: { ...(prev.pack[ex] ?? {}), [dirName]: arr } },
      };
    });
  }

  return (
    <>
      <ScreenHead
        kicker="Feature 04"
        title="Directory & launch pack generator"
        lede="A ready-to-paste kit for launch sites: taglines, descriptions, feature bullets and a submission checklist per directory."
      />
      <NoteBanner kind="info">
        Directories are the fastest free win: early visitors, social proof and Google-trust backlinks in a single
        afternoon of submissions.
      </NoteBanner>

      <div className="subhead">Your launch copy</div>
      <div className="grid-2">
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Taglines (pick one)</h3>
          {p.taglines.map((t) => (
            <div key={t} className="rewrite-item">
              <p style={{ fontWeight: 500 }}>{t}</p>
              <CopyButton text={t} />
            </div>
          ))}
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Short description</h3>
          <div className="copy-block" style={{ fontSize: "0.86rem" }}>
            {p.shortDescription}
            <CopyButton text={p.shortDescription} />
          </div>
          <div className="subhead">Feature bullets</div>
          <ul style={{ marginLeft: 18, fontSize: "0.86rem", color: "var(--text-2)" }}>
            {p.featureBullets.map((b) => (
              <li key={b} style={{ padding: "3px 0" }}>
                {b}
              </li>
            ))}
          </ul>
          <CopyButton text={p.featureBullets.map((b) => `- ${b}`).join("\n")} label="Copy all bullets" className="copy-btn" />
        </div>
      </div>

      <div
        className="subhead"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}
      >
        <span>Directory submission checklists</span>
        <CopyButton
          text={fullListing}
          label="Copy full launch listing"
          toastMessage="Full launch listing copied"
          className="btn btn-soft btn-sm"
        />
      </div>

      <div className="grid-2">
        {p.directories.map((d) => {
          const arr = checks[d.name] ?? d.checklist.map(() => false);
          const done = arr.filter(Boolean).length;
          return (
            <div key={d.name} className="card card-hover dir-card">
              <div className="dir-head">
                <h3>{d.name}</h3>
                <span className={`dir-fit badge ${badgeClassFor(d.fit)}`}>{d.fit} fit</span>
              </div>
              <span className="dir-url">{d.url}</span>
              <p className="dir-why">{d.why}</p>
              <ul className="checklist">
                {d.checklist.map((item, i) => (
                  <li key={item}>
                    <label className="check-row">
                      <input
                        type="checkbox"
                        checked={!!arr[i]}
                        onChange={() => toggleCheck(d.name, i, d.checklist)}
                      />
                      <span className="check-box" aria-hidden>
                        ✓
                      </span>
                      <span className="cr-text">{item}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                <span className="dir-progress">
                  {done}/{d.checklist.length} done
                </span>
                <CopyButton
                  text={d.checklist.map((c, i) => `[${arr[i] ? "x" : " "}] ${c}`).join("\n")}
                  label="Copy list"
                />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}