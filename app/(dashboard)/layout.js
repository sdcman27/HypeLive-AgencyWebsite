"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { fetchAgency } from "@/components/redux/slices/agencySlice";

export default function DashboardLayout({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAgency());
  }, [dispatch]);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-[#F6FAFF] p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
