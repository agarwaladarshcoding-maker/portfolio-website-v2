import React, { forwardRef } from "react";

type Props = {
  title: string;
  paused: boolean;
  onToggle: () => void;
  note?: string;
  children: React.ReactNode;
};

// Shared frame for the animated illustrations, with a pause control.
const Demo = forwardRef<HTMLDivElement, Props>(({ title, paused, onToggle, note, children }, ref) => (
  <div ref={ref} className="demo spot">
    <div className="flex items-center justify-between gap-4 mb-4">
      <p className="text-muted">{title}</p>
      <button type="button" onClick={onToggle} className="text-muted underline underline-offset-4 motion-reduce:hidden">
        {paused ? "Play" : "Pause"}
      </button>
    </div>
    {children}
    <p className="text-muted text-xs mt-4">{note || "Illustration of how it works, not live data"}</p>
  </div>
));
Demo.displayName = "Demo";
export default Demo;
