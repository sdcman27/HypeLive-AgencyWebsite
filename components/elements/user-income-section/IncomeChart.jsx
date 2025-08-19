// Usage inside IncomeSection.jsx
import { IncomeChartComponent } from "@/components/elements/user-income-section/IncomeChartComponent";
import { OnlineNowList } from "@/components/elements/user-income-section/OnlineNowList";

export default function IncomeSection({ onlineUsers }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
      <IncomeChartComponent />
      <OnlineNowList onlineUsers={onlineUsers} />
    </div>
  );
}
