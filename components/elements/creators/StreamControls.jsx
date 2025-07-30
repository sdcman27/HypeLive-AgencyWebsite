"use client";

import { Button } from "@/components/ui/button";
import SwitchToggle from "@/components/ui/SwitchToggle";

export default function StreamControls() {
  return (
    <div className="flex flex-col  justify-between gap-8 mt-8">
      {/* Toggles */}
      <div className="flex flex-1 justify-evenly gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0A1629] font-semibold text-sm">
            Fixed Payout
          </span>

          <SwitchToggle />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0A1629] font-semibold text-sm">
            Sponsored Live Stream
          </span>
          <SwitchToggle />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-1 justify-evenly gap-4">
        <Button
          className="rounded-[10px] px-8 py-3 text-black text-base font-semibold "
          style={{
            background:
              "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
          }}
        >
          End The Stream
        </Button>
        <Button
          className="rounded-[10px] px-8 py-3 text-white text-base font-semibold "
          style={{
            background:
              "linear-gradient(270deg, #702C2C 0%, #E93838 48.33%, #702C2C 100%)",
          }}
        >
          Remove From Agency
        </Button>
      </div>
    </div>
  );
}
