import { AlertTriangle } from "lucide-react";

interface DisclaimerBoxProps {
  children?: React.ReactNode;
}

const defaultText =
  "This tool provides estimates for informational purposes only. It is not financial, tax, legal, or professional advice. Actual results may vary based on federal, state, local, and personal factors.";

export function DisclaimerBox({ children }: DisclaimerBoxProps) {
  return (
    <div className="flex gap-4 rounded-xl border border-warning-soft bg-warning-soft p-5 sm:p-6">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/60">
        <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden />
      </div>
      <div className="text-sm leading-relaxed text-warning-text">
        <p className="mb-1 font-semibold text-text">Important Disclaimer</p>
        <p>{children || defaultText}</p>
      </div>
    </div>
  );
}
