"use client";

import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import SwitchToggle from "@/components/ui/SwitchToggle";
import { useParams } from "next/navigation";
import {
  endUserLiveStream,
  fetchAgencyUserDetail,
  fetchAgencyUsers,
  removeUserFromAgency,
  updateUserPayoutMethod,
} from "@/components/redux/slices/agencyUsersSlice";
import { toast } from "sonner";

export default function StreamControls({ selectedUser }) {
  const dispatch = useDispatch();
  const { id: userId } = useParams();
  const agencyId = useSelector((state) => state.agency?.data?.agencyId);

  const withdrawalMethod = selectedUser?.payoutStatus?.withdrawalMethod;
  const livePresence = selectedUser?.livePresence;

  const isFixed = withdrawalMethod === "Fixed";
  const isCommission = withdrawalMethod === "Commission";

  const handleToggle = (method) => {
    if (!userId || withdrawalMethod === method) return;
    dispatch(updateUserPayoutMethod({ userId, method }))
      .unwrap()
      .then(() => {
        toast.success(`Payout method updated to ${method}`);
        dispatch(fetchAgencyUserDetail({ agencyId, targetUserId: userId }));
      })
      .catch((err) => {
        console.log("err", err?.data?.message);
        toast.error(err?.data?.message || "Failed to update payout method");
      });
  };

  const handleEndStream = () => {
    if (!userId || !livePresence) return;
    dispatch(endUserLiveStream({ userId }))
      .unwrap()
      .then(() => {
        toast.success("Live stream ended");
        dispatch(fetchAgencyUserDetail({ agencyId, targetUserId: userId }));
      })
      .catch((err) => {
        console.log("err", err);
        toast.error(err?.data?.message || "Failed to end live stream");
      });
  };

  const handleRemoveFromAgency = () => {
    if (!userId || !agencyId) return;
    dispatch(removeUserFromAgency({ agencyId, userId }))
      .unwrap()
      .then(() => {
        toast.success("User removed from agency");
        dispatch(fetchAgencyUsers({ agencyId }));
      })
      .catch(() => {
        toast.error("Failed to remove user");
      });
  };

  return (
    <div className="flex flex-col justify-between gap-8 mt-8">
      {/* Toggles */}
      <div className="flex flex-1 justify-evenly gap-8">
        {/* Fixed Payout */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0A1629] font-semibold text-sm">
            Fixed Payout
          </span>
          <SwitchToggle
            checked={isFixed}
            onCheckedChange={(val) => {
              if (val) handleToggle("Fixed");
            }}
          />
        </div>

        {/* Sponsored Live Stream */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[#0A1629] font-semibold text-sm">
            Sponsored Live Stream
          </span>
          <SwitchToggle
            checked={isCommission}
            onCheckedChange={(val) => {
              if (val) handleToggle("Commission");
            }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-1 justify-evenly gap-4">
        <Button
          className="rounded-[10px] px-8 py-3 text-black text-base font-semibold"
          disabled={!livePresence}
          style={{
            background:
              "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
          }}
          onClick={handleEndStream}
        >
          End The Stream
        </Button>
        <Button
          className="rounded-[10px] px-8 py-3 text-white text-base font-semibold"
          style={{
            background:
              "linear-gradient(270deg, #702C2C 0%, #E93838 48.33%, #702C2C 100%)",
          }}
          onClick={handleRemoveFromAgency}
        >
          Remove From Agency
        </Button>
      </div>
    </div>
  );
}
