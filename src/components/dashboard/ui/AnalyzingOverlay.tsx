"use client";

import { useEffect, useState } from "react";
import { getAnalyzingMessages } from "@/data/loadDemoData";

export function AnalyzingOverlay({ onDone }: { onDone: () => void }) {
  const msgs = getAnalyzingMessages();
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(12);

  useEffect(() => {
    const step = 3000 / msgs.length;
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      if (i < msgs.length) {
        setIndex(i);
        setWidth(Math.round((i / msgs.length) * 100));
      } else {
        window.clearInterval(timer);
        onDone();
      }
    }, step);
    return () => window.clearInterval(timer);
  }, [msgs.length, onDone]);

  return (
    <div className="analyzing" role="dialog" aria-modal aria-labelledby="analyzing-title">
      <div className="analyzing-box">
        <div className="spinner" aria-hidden />
        <h3 id="analyzing-title">AI is analyzing your product</h3>
        <div className="analyzing-msg">{msgs[index]}</div>
        <div className="analyzing-bar">
          <i style={{ width: `${width}%` }} />
        </div>
      </div>
    </div>
  );
}