// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import { UserGrid } from "@/components/shared/UserGrid";
// import { Button } from "@/components/ui/button";
// import { ChevronRight } from "lucide-react";
// import { AnnouncementList } from "./AnnouncementList";
// import IncomeSection from "../user-income-section/IncomeChart";

// import {
//   fetchDashboardBrief,
//   fetchOnline,
//   fetchUpcoming,
// } from "@/components/redux/slices/dashboardSlice";
// // import { announcements as demoAnnouncements } from "@/components/ui_data/dashboardData";
// import { UserGridSkeleton } from "@/components/shared/UserGridSkeleton";

// export default function DashboardPage() {
//   const dispatch = useDispatch();
//   const agencyId = useSelector((s) => s.agency?.data?.agencyId);
//   const { data: userData } = useSelector((state) => state?.user);
//   const { data, loading: upcomingLoading } = useSelector(
//     (s) => s.dashboard.upcoming
//   );
//   const {
//     data: onlineUsers,
//     loading: onlineLoading,
//     error: onlineError,
//   } = useSelector((s) => s.dashboard.online);

//   console.log("onlineUsers", onlineUsers);

//   // fetch on mount
//   useEffect(() => {
//     dispatch(fetchOnline());
//   }, [dispatch]);

//   console.log("data", data);

//   useEffect(() => {
//     dispatch(fetchUpcoming());
//   }, [dispatch]);

//   // 🔸 Local pagination state only
//   const [page, setPage] = useState(1);
//   const [limit] = useState(8);

//   const brief = useSelector((s) => s.dashboard?.data);
//   const loading = useSelector((s) => s.dashboard?.loading);

//   useEffect(() => {
//     if (agencyId) {
//       dispatch(fetchDashboardBrief({ agencyId, page, limit }));
//     }
//   }, [agencyId, page, limit, dispatch]);

//   const users = brief?.users ?? brief?.data?.users ?? [];
//   const total = brief?.total ?? brief?.data?.total ?? undefined;
//   // const announcements = brief?.announcements ?? demoAnnouncements;

//   const hasPrev = page > 1;
//   const hasNext = useMemo(() => {
//     if (typeof total === "number") return page * limit < total;
//     return Array.isArray(users) ? users.length === limit : false;
//   }, [total, page, limit, users]);

//   const goPrev = () => {
//     if (hasPrev) setPage((p) => p - 1);
//   };
//   const goNext = () => {
//     if (hasNext) setPage((p) => p + 1);
//   };

//   return (
//     <div className="min-h-screen bg-[#F6FAFF]">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <p className="text-base text-gray-500 mb-2">{`Welcome back, ${
//             userData?.firstName || userData?.lastName
//               ? `${userData.firstName || ""} ${userData.lastName || ""}`.trim()
//               : "N/A"
//           }!`}</p>
//           <div className="flex items-center justify-between">
//             <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
//             {/* <DatePickerWithRange /> */}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Users card */}
//           <div className="lg:col-span-2 bg-white rounded-xl p-4 shadow-[1px_2px_16px_rgba(0,0,0,0.10)]">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-2xl font-bold text-[#0A1629]">Users</h2>
//             </div>

//             {loading ? (
//               <UserGridSkeleton count={8} />
//             ) : (
//               <>
//                 <UserGrid users={users} onViewClick={() => {}} />
//                 {/* Local pagination controls */}
//                 <div className="mt-4 flex items-center justify-between">
//                   <div className="text-xs text-gray-500">
//                     Page {page}
//                     {typeof total === "number" && (
//                       <>
//                         {" "}
//                         · Showing {(page - 1) * limit + 1}–
//                         {Math.min(page * limit, total)} of {total}
//                       </>
//                     )}
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={goPrev}
//                       disabled={!hasPrev || loading}
//                       className="disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Prev
//                     </Button>
//                     <Button
//                       variant="outline"
//                       size="sm"
//                       onClick={goNext}
//                       disabled={!hasNext || loading}
//                       className="disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       Next
//                     </Button>
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>

//           {/* Announcements */}
//           <div className="bg-white rounded-xl p-4 shadow-[1px_2px_16px_rgba(0,0,0,0.10)]">
//             <div className="flex items-center justify-between mb-8">
//               <h2 className="text-2xl font-semibold text-[#0A1629]">
//                 Announcements
//               </h2>
//               <Button
//                 variant="ghost"
//                 size="sm"
//                 className="text-blue-600 hover:text-blue-700"
//               >
//                 Add <ChevronRight className="h-4 w-4 ml-1" />
//               </Button>
//             </div>
//             <AnnouncementList feed={data?.feed} />
//           </div>
//         </div>
//       </div>

//       {/* Income section */}
//       <div className="mt-12">
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="text-2xl font-bold text-[#0A1629]">Income</h2>
//         </div>
//         <IncomeSection onlineUsers={onlineUsers} />
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { UserGrid } from "@/components/shared/UserGrid";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { AnnouncementList } from "./AnnouncementList";
import IncomeSection from "../user-income-section/IncomeChart";
import { UserGridSkeleton } from "@/components/shared/UserGridSkeleton";
import Loader from "@/components/ui/loader";

import {
  fetchDashboardBrief,
  fetchOnline,
  fetchUpcoming,
} from "@/components/redux/slices/dashboardSlice";

export default function DashboardPage() {
  const dispatch = useDispatch();

  // ---- Redux state ----
  const agencyId = useSelector((s) => s.agency?.data?.agencyId);
  const userData = useSelector((s) => s.user?.data);

  const brief = useSelector((s) => s.dashboard?.data);
  const briefLoading = useSelector((s) => s.dashboard?.loading);
  const briefError = useSelector((s) => s.dashboard?.error);

  const {
    data: upcomingData,
    loading: upcomingLoading,
    error: upcomingError,
  } = useSelector((s) => s.dashboard.upcoming);

  const {
    data: onlineUsers,
    loading: onlineLoading,
    error: onlineError,
  } = useSelector((s) => s.dashboard.online);

  // ---- Effects ----
  useEffect(() => {
    // online list & upcoming feed don’t need params
    dispatch(fetchOnline());
    dispatch(fetchUpcoming());
  }, [dispatch]);

  // pagination handled locally only
  const [page, setPage] = useState(1);
  const [limit] = useState(8);

  useEffect(() => {
    if (agencyId) {
      dispatch(fetchDashboardBrief({ agencyId, page, limit }));
    }
  }, [agencyId, page, limit, dispatch]);

  // ---- Derived ----
  const users = brief?.users ?? brief?.data?.users ?? [];
  const total = brief?.total ?? brief?.data?.total ?? undefined;

  const hasPrev = page > 1;
  const hasNext = useMemo(() => {
    if (typeof total === "number") return page * limit < total;
    return Array.isArray(users) ? users.length === limit : false;
  }, [total, page, limit, users]);

  const goPrev = () => hasPrev && setPage((p) => p - 1);
  const goNext = () => hasNext && setPage((p) => p + 1);

  const fullName =
    userData?.firstName || userData?.lastName
      ? `${userData.firstName || ""} ${userData.lastName || ""}`.trim()
      : "N/A";

  return (
    <div className="min-h-screen bg-[#F6FAFF]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-base text-gray-500 mb-2">{`Welcome back, ${fullName}!`}</p>
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Users */}
          <div className="lg:col-span-2 bg-white rounded-xl p-4 shadow-[1px_2px_16px_rgba(0,0,0,0.10)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#0A1629]">Users</h2>
            </div>

            {briefLoading ? (
              <UserGridSkeleton count={8} />
            ) : briefError ? (
              <div className="h-[300px] flex items-center justify-center text-sm text-red-600">
                {typeof briefError === "string"
                  ? briefError
                  : "Failed to load users."}
              </div>
            ) : (
              <>
                <UserGrid users={users} onViewClick={() => {}} />

                {/* Local pagination */}
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    Page {page}
                    {typeof total === "number" && (
                      <>
                        {" "}
                        · Showing {(page - 1) * limit + 1}–
                        {Math.min(page * limit, total)} of {total}
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={goPrev}
                      disabled={!hasPrev || briefLoading}
                      className="disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Prev
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={goNext}
                      disabled={!hasNext || briefLoading}
                      className="disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Announcements / Upcoming feed */}
          <div className="bg-white rounded-xl p-4 shadow-[1px_2px_16px_rgba(0,0,0,0.10)]">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-semibold text-[#0A1629]">
                Announcements
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className="text-blue-600 hover:text-blue-700"
              >
                Add <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>

            {upcomingLoading ? (
              <div className="h-[260px] flex items-center justify-center">
                <Loader size={28} />
              </div>
            ) : upcomingError ? (
              <div className="h-[260px] flex items-center justify-center text-sm text-red-600">
                {typeof upcomingError === "string"
                  ? upcomingError
                  : "Failed to load upcoming feed."}
              </div>
            ) : (upcomingData?.feed?.length ?? 0) === 0 ? (
              <div className="text-sm text-gray-500">Nothing upcoming.</div>
            ) : (
              <AnnouncementList feed={upcomingData?.feed} />
            )}
          </div>
        </div>
      </div>

      {/* Income section */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#0A1629]">Income</h2>
          {onlineLoading && (
            <div className="text-xs text-gray-500 flex items-center gap-2">
              <Loader size={16} /> updating online…
            </div>
          )}
        </div>

        {/* pass safe defaults */}
        <IncomeSection onlineUsers={onlineUsers || []} />
      </div>
    </div>
  );
}
