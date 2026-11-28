"use client";

import { useDashboard } from "@/components/dashboard/DashboardProvider";

export function CopyButton({
  text,
  label = "Copy",
  toastMessage,
  className = "copy-btn",
}: {
  text: string;
  label?: string;
  toastMessage?: string;
  className?: string;
}) {
  const { toast } = useDashboard();

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        void navigator.clipboard.writeText(text);
        toast(toastMessage ?? "Copied to clipboard");
      }}
    >
      {label}
    </button>
  );
}

export function CopyBlock({
  text,
  copyLabel,
  className = "copy-block",
  children,
}: {
  text: string;
  copyLabel?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={className}>
      {children ?? text}
      <CopyButton text={text} label={copyLabel ?? "Copy"} />
    </div>
  );
}