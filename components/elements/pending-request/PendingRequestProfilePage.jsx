"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAgencyRequestById,
  clearUserDetail,
  acceptAgencyRequest,
  denyAgencyRequest,
} from "@/components/redux/slices/agencyRequestsSlice";
import { CreatorSidebarCard } from "@/components/elements/creators/CreatorSidebar";
import TopFollowersCarousel from "@/components/elements/creators/TopFollowersCarousel";
import { Button } from "@/components/ui/button";
import { Instagram, LinkedIn, Spotify, X } from "@/components/assets";
import Loader from "@/components/ui/loader";
import { toast } from "sonner";

export default function PendingRequestProfilePage({ targetUserId }) {
  const dispatch = useDispatch();
  const { data, loading } = useSelector(
    (store) => store.agencyRequests.userDetail
  );
  const { loading: acceptLoading, success: acceptSuccess } = useSelector(
    (store) => store.agencyRequests.acceptAction
  );
  const {
    loading: denyLoading,
    success: denySuccess,
    error: denyError,
  } = useSelector((s) => s.agencyRequests.denyAction);

  const selected = data?.request;

  console.log("selected", selected);

  useEffect(() => {
    if (targetUserId) dispatch(fetchAgencyRequestById(targetUserId));
    return () => dispatch(clearUserDetail());
  }, [targetUserId, dispatch]);

  const handleAccept = () => {
    const requestId = selected?.id;
    if (!requestId) return;

    dispatch(acceptAgencyRequest(requestId))
      .unwrap()
      .then((res) => {
        const msg = res?.data?.message || res?.message || "Request accepted";
        toast.success(msg);
        // re-fetch the latest detail
        dispatch(fetchAgencyRequestById(requestId));
      })
      .catch((err) => {
        console.log("accept error", err?.data?.message || err?.message || err);
        toast.error(
          err?.data?.message || err?.message || "Failed to accept request"
        );
      });
  };

  const handleDeny = () => {
    const id = selected?.id;
    if (!id) return toast.error("No request ID");

    dispatch(denyAgencyRequest(id))
      .unwrap()
      .then((res) => {
        const msg = res?.data?.message || res?.message || "Request denied";
        toast.success(msg);
        dispatch(fetchAgencyRequestById(id));
      })
      .catch((err) => {
        toast.error(err?.data?.message || err?.message || "Failed to deny");
      });
  };

  if (loading) {
    return (
      <div className="bg-[#F6FAFD] min-h-screen flex items-center justify-center">
        <Loader size={50} />
      </div>
    );
  }

  return (
    <div className="bg-[#F6FAFD] min-h-screen">
      <h1 className="text-3xl font-semibold text-[#0A1629] mb-6">
        Creator Profile
      </h1>

      <div className="grid grid-cols-12 gap-y-10">
        <div className="col-span-4">
          <CreatorSidebarCard selectedUser={selected} />
        </div>

        <div className="col-span-8">
          <TopFollowersCarousel
            selectedUserTopFollowers={selected?.topFollowers}
          />

          <div className="flex flex-col items-center gap-6">
            <div className="flex justify-center gap-10 mt-12">
              {[
                { label: "Twitter", icon: <X />, value: selected?.twitter },
                {
                  label: "Instagram",
                  icon: <Instagram />,
                  value: selected?.instagram,
                },
                {
                  label: "LinkedIn",
                  icon: <LinkedIn />,
                  value: selected?.linkedin,
                },
                {
                  label: "Spotify",
                  icon: <Spotify />,
                  value: selected?.spotify,
                },
              ].map(({ label, icon, value }) => (
                <div key={label} className="flex flex-col items-center gap-4">
                  {value ? (
                    <a
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-black flex items-center justify-center transition"
                    >
                      {icon}
                    </a>
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center">
                      {icon}
                    </div>
                  )}
                  <p className="text-sm text-[#0A1629]">{label}</p>
                </div>
              ))}
            </div>

            <Button className="bg-[#3F8CFF] hover:bg-[#1f6fe0] text-white font-medium px-6 py-3 rounded-xl text-base shadow mt-12">
              Message Creator
            </Button>

            <div className="flex items-center gap-6 mt-12">
              {/* <Button
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow"
                style={{
                  background:
                    "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
                }}
              >
                Accept
              </Button> */}
              <Button
                onClick={handleAccept}
                disabled={acceptLoading}
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow flex items-center justify-center gap-2"
                style={{
                  background:
                    "linear-gradient(270deg, #70602C 0%, #D2BF91 48.33%, #70602C 100%)",
                }}
              >
                {acceptLoading
                  ? "Accepting..."
                  : acceptSuccess
                  ? "Accepted"
                  : "Accept"}
              </Button>
              {/* <Button
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow"
                style={{
                  background:
                    "linear-gradient(270deg, #702C2C 0%, #E93838 48.33%, #702C2C 100%)",
                }}
              >
                Deny
              </Button> */}
              <Button
                onClick={handleDeny}
                disabled={denyLoading}
                className="w-[220px] h-12 rounded-xl text-black font-medium text-base shadow flex items-center justify-center gap-2"
                style={{
                  background:
                    "linear-gradient(270deg,#702C2C 0%,#E93838 48.33%,#702C2C 100%)",
                }}
              >
                {denyLoading ? "Denying..." : denySuccess ? "Denied" : "Deny"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
