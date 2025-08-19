"use client";

import { RevenueTrendsChart } from "@/components/elements/creators/RevenueTrendsChart";
import { CreatorSidebarCard } from "@/components/elements/creators/CreatorSidebar";
import TopFollowersCarousel from "@/components/elements/creators/TopFollowersCarousel";
import { DatePickerWithRange } from "@/components/shared/DatePickerWithRange";
import StreamControls from "@/components/elements/creators/StreamControls";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  fetchAgencyUserDetail,
  fetchMemberRevenue,
} from "@/components/redux/slices/agencyUsersSlice";
import Loader from "@/components/ui/loader";
import { fetchUserToggles } from "@/components/redux/slices/userTogglesSlice";

export default function CreatorProfilePage({ targetUserId }) {
  const dispatch = useDispatch();
  const agencyId = useSelector((state) => state.agency.data.agencyId);
  const userDetail = useSelector(
    (state) => state.agencyUsers?.userDetail || {}
  );

  const selectedUser = userDetail?.userDetails || {};
  const selectedUserTopFollowers = userDetail?.topFollowers;

  const memberRevenue = useSelector(
    (state) => state.agencyUsers?.memberRevenue?.data
  );

  const toggles = useSelector((state) => state.userToggles.data);
  const togglesLoading = useSelector((state) => state.userToggles.loading);

  const loading = useSelector((state) => state.agencyUsers.loading);

  useEffect(() => {
    if (agencyId && targetUserId) {
      dispatch(fetchAgencyUserDetail({ agencyId, targetUserId }));

      // ✅ Fetch revenue with days=365 & groupBy=month
      dispatch(
        fetchMemberRevenue({
          memberId: targetUserId,
          days: 365,
          groupBy: "month",
        })
      );
      dispatch(fetchUserToggles({ agencyId, userId: targetUserId }));
    }
  }, [agencyId, targetUserId, dispatch]);

  return (
    <div className="bg-[#F6FAFD] min-h-screen">
      <h1 className="text-3xl font-semibold text-[#0A1629] mb-6">
        Creator Profile
      </h1>

      {loading ? (
        <Loader size={50} />
      ) : (
        <div className="grid grid-cols-12 gap-y-10">
          <div className="col-span-4">
            <CreatorSidebarCard selectedUser={selectedUser} />
          </div>
          <div className="col-span-8">
            <TopFollowersCarousel
              selectedUserTopFollowers={selectedUserTopFollowers}
            />
            <div className="flex justify-end items-end mt-6">
              <DatePickerWithRange />
            </div>
            <div className="my-6 pl-4">
              <RevenueTrendsChart revenueData={memberRevenue} />
            </div>

            {/* Toggles & Actions */}

            <StreamControls toggles={toggles} selectedUser={selectedUser} />
          </div>
        </div>
      )}
    </div>
  );
}
