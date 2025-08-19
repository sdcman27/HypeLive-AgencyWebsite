"use client";

import { Button } from "@/components/ui/button";
import SwitchToggle from "@/components/ui/SwitchToggle";
import { useDispatch, useSelector } from "react-redux";
import {
  addSponsorship,
  removeSponsorship,
  setPayoutMethod,
} from "@/components/redux/slices/userTogglesSlice";
import {
  endUserLiveStream,
  removeUserFromAgency,
} from "@/components/redux/slices/agencyUsersSlice";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import Loader from "@/components/ui/loader";
import { useMemo, useState } from "react";

export default function StreamControls({ toggles, selectedUser }) {
  const dispatch = useDispatch();
  const { id: userId } = useParams(); // target user id
  const agencyId = useSelector((state) => state.agency?.data?.agencyId);

  const sponsorMutating = useSelector((s) => s.userToggles?.mutating);
  const payoutMutating = useSelector((s) => s.userToggles?.payoutMutating);

  const [ending, setEnding] = useState(false);
  const [removing, setRemoving] = useState(false);

  const isSponsored = !!toggles?.state?.isSponsored;
  const withdrawalMethod = toggles?.state?.withdrawalMethod; // "fixed" | "commission"

  // livePresence must be a non-null UUID string to enable "End The Stream"
  const livePresence = selectedUser?.livePresence;
  const livePresenceValid = useMemo(() => {
    if (typeof livePresence !== "string") return false;
    return /^[0-9a-fA-F-]{36}$/.test(livePresence);
  }, [livePresence]);

  // === Sponsorship toggle ===
  const handleSponsorshipToggle = (nextChecked) => {
    if (!agencyId || !userId) return;

    if (nextChecked) {
      dispatch(addSponsorship({ agencyId, userId }))
        .unwrap()
        .then((res) =>
          toast.success(res?.message || "Sponsorship enabled successfully.")
        )
        .catch((err) =>
          toast.error(err?.message || err || "Failed to enable sponsorship.")
        );
    } else {
      dispatch(removeSponsorship({ agencyId, userId }))
        .unwrap()
        .then((res) =>
          toast.success(
            res?.message ||
              "User removed from sponsored streamers successfully."
          )
        )
        .catch((err) =>
          toast.error(err?.message || err || "Failed to disable sponsorship.")
        );
    }
  };

  // === Payout method toggle ===
  // checked=true => fixed (GREEN), checked=false => commission (GRAY)
  const fixedChecked = withdrawalMethod === "fixed";
  const handlePayoutToggle = (nextChecked) => {
    if (!userId) return;
    const method = nextChecked ? "fixed" : "commission";
    dispatch(setPayoutMethod({ userId, method }))
      .unwrap()
      .then((res) => toast.success(res?.message || "Payout method updated."))
      .catch((err) =>
        toast.error(err?.message || err || "Failed to update payout method.")
      );
  };

  // === End stream button ===
  const handleEndStream = () => {
    if (!userId || !livePresenceValid) return;
    setEnding(true);
    dispatch(endUserLiveStream({ userId }))
      .unwrap()
      .then((res) =>
        toast.success(res?.message || "Stream ended successfully.")
      )
      .catch((err) =>
        toast.error(err?.message || err || "Failed to end the stream.")
      )
      .finally(() => setEnding(false));
  };

  // === Remove from agency button ===
  const handleRemoveFromAgency = () => {
    if (!agencyId || !userId) return;
    setRemoving(true);
    dispatch(removeUserFromAgency({ agencyId, userId }))
      .unwrap()
      .then((res) => toast.success(res?.message || "User removed from agency."))
      .catch((err) =>
        toast.error(err?.message || err || "Failed to remove user.")
      )
      .finally(() => setRemoving(false));
  };

  return (
    <div className="flex flex-col justify-between gap-8 mt-8">
      {/* Toggles */}
      <div className="flex flex-1 justify-evenly gap-8">
        {/* Payout method */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0A1629] font-semibold text-sm flex items-center gap-2">
            Fixed Payout
            {payoutMutating && <Loader size={16} />}
          </span>

          {/* GREEN when fixed; GRAY when commission */}
          <div className={fixedChecked ? "text-green-600" : "text-gray-500"}>
            <SwitchToggle
              checked={fixedChecked}
              onCheckedChange={handlePayoutToggle}
              disabled={payoutMutating}
              aria-busy={payoutMutating ? "true" : "false"}
            />
          </div>
        </div>

        {/* Sponsorship */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0A1629] font-semibold text-sm">
            Sponsored Live Stream {sponsorMutating && <Loader size={16} />}
          </span>
          <SwitchToggle
            checked={isSponsored}
            onCheckedChange={handleSponsorshipToggle}
            disabled={sponsorMutating}
            aria-busy={sponsorMutating ? "true" : "false"}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-1 justify-evenly gap-4">
        <Button
          onClick={handleEndStream}
          disabled={!livePresenceValid || ending}
          className="rounded-[10px] px-8 py-3 text-black text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background:
              "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
          }}
        >
          {ending ? <Loader size={18} /> : "End The Stream"}
        </Button>

        <Button
          onClick={handleRemoveFromAgency}
          disabled={removing}
          className="rounded-[10px] px-8 py-3 text-white text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background:
              "linear-gradient(270deg, #702C2C 0%, #E93838 48.33%, #702C2C 100%)",
          }}
        >
          {removing ? <Loader size={18} /> : "Remove From Agency"}
        </Button>
      </div>
    </div>
  );
}
