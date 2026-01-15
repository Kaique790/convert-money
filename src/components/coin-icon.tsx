import type { ReactNode } from "react";

export function CoinIcon({ children }: { children: ReactNode }) {
  return (
    <div className="p-3 flex gap-2 w-fit rounded-full bg-secondary shadow-[inset_0px_0px_15px_#0000005c]">
      {children}
    </div>
  );
}
