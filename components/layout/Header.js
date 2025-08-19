"use client";

import { Bell, ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchCurrentUser } from "../redux/slices/userSlice";
import Loader from "../ui/loader";
import Image from "next/image";

export default function Header() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state?.user);

  useEffect(() => {
    dispatch(fetchCurrentUser()); // 👈 call API once when header loads
  }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <header className="bg-[#F6FAFF] py-4 px-6 flex items-center justify-between shadow-sm">
      {/* Search */}
      <div className="relative w-full max-w-sm h-12">
        {/* <Input
          placeholder="Search"
          className="pl-12 pr-4 text-sm rounded-[14px] h-full border border-white bg-white shadow-[0px_6px_58px_0px_rgba(196,203,214,0.10)] focus-visible:ring-0 focus-visible:border-white focus:outline-none"
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" /> */}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Notification */}
        <Button
          variant="ghost"
          size="icon"
          className="bg-white rounded-xl shadow-sm h-12 w-12 flex items-center justify-center"
        >
          <Bell className="text-[#0A1629]" />
        </Button>

        {/* Profile dropdown */}
        <div className="h-12 flex items-center bg-white rounded-xl px-4 shadow-sm cursor-pointer">
          <Avatar className="h-8 w-8 bg-gray-300">
            <AvatarImage
              src={data?.avatar || "/user-avatar.png"}
              alt="Evan Yates"
            />
            <AvatarFallback>EY</AvatarFallback>
          </Avatar>
          <span className="ml-2 text-base font-bold text-[#0A1629]">
            {data?.firstName || data?.lastName
              ? `${data.firstName || ""} ${data.lastName || ""}`.trim()
              : "N/A"}
          </span>
          {/* <ChevronDown className="ml-1 h-4 w-4 text-gray-500" /> */}
        </div>
      </div>
    </header>
  );
}
