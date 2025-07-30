import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePickerWithRange } from "@/components/shared/DatePickerWithRange";
import { UserGrid } from "@/components/shared/UserGrid";
import { AnnouncementList } from "@/components/elements/dashboard-user/AnnouncementList";
import { announcements, users } from "@/components/ui_data/dashboardData";
import IncomeSection from "@/components/elements/user-income-section/IncomeChart";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F6FAFF]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-base text-gray-500 mb-2">Welcome back, Evan!</p>
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
            <DatePickerWithRange />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl p-4 shadow-[1px_2px_16px_rgba(0,0,0,0.10)]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-[#0A1629]">Users</h2>
              <Button
                variant="ghost"
                className="text-blue-600 hover:text-blue-700"
              >
                View all
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <UserGrid users={users} />
          </div>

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
            <AnnouncementList announcements={announcements} />
          </div>
        </div>
      </div>
      <div className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#0A1629]">Income</h2>
        </div>
        <IncomeSection />
      </div>
    </div>
  );
}
