import { LiveClock } from "@/components/ui/LiveClock";
import { lockNotifications } from "@/data/profile";
import { AppFrame } from "./AppFrame";
import { LockNotifications } from "./LockNotifications";

/** Lock screen with live KSA date/time. Pair with <IPhone showTime={false}>. */
export function LockScreen() {
  return (
    <AppFrame className="items-center gap-[.2em] bg-[radial-gradient(120%_70%_at_50%_0%,#3a3d47,#15161b_50%,#07070a)] pt-[17%]">
      <LiveClock format="date" className="text-[.9em] font-semibold opacity-80" />
      <LiveClock format="time" className="text-[4.4em] leading-none font-bold tracking-[-0.04em]" />
      <LockNotifications items={lockNotifications} />
    </AppFrame>
  );
}
