"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarIcon, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BirthdayDateInput } from "@/components/ui/BirthdayDateInput";
import { formatDate } from "@/lib/helpers/dateUtils";

export const CreatorSidebarCard = ({ selectedUser }) => {
  const user = selectedUser?.userDetails || {};

  const formData = {
    firstName: user.firstName,
    lastName: user.lastName,
    coins: user.totalCoins ?? "N/A",
    username: user.username || "N/A",
    followers: user?.followers || "N/A",
    location: user?.location || "N/A",
    birthday: user?.dob?.split(" ")[0] || "",
    hoursStreamed: selectedUser?.totalHoursStreamed ?? "N/A",
    email: user.email || "N/A",
    mobile: user.mobile || "N/A",
    status: selectedUser?.isSuspended ? "inactive" : "active",
  };

  const fields = [
    { label: "Username", key: "username" },
    { label: "Total Followers", key: "followers" },
    {
      label: "Location",
      key: "location",
      icon: <MapPin className="h-4 w-4" />,
    },
    {
      label: "Birthday Date",
      key: "birthday",
      type: "date",
    },
    { label: "Total Hours Streamed", key: "hoursStreamed" },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 w-full shadow">
      {/* Profile Header */}
      <div className="w-[50px] h-[50px] rounded-full overflow-hidden">
        <Image
          src={user?.avatar || "/png/avatar-1.png"}
          width={50}
          height={50}
          alt="Avatar"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex items-center gap-4 mt-4 border-b border-gray-200 pb-3">
        <div className="flex flex-col gap-1">
          <p className="font-bold text-[22px] text-[#0A1629] leading-none">
            {/* Allen Perkins */}
            {formData.firstName || formData.lastName
              ? `${formData.firstName || ""} ${formData.lastName || ""}`
              : "N/A"}
          </p>
          <div className="flex items-center gap-1 text-sm text-[#0A1629]">
            <Image src="/png/Hype-Live.png" alt="coin" width={14} height={14} />
            {/* 3000 */}
            {formData.coins}
          </div>
          <p className="text-sm text-[#7D8592]">
            {" "}
            Start Date: {formatDate(user.joinedAt)}
          </p>
        </div>
      </div>

      {/* Info Fields */}
      <div className="mt-6 space-y-4">
        {fields.map(({ label, key, icon, type }) => (
          <div key={key}>
            <Label className="text-sm text-[#7D8592]">{label}</Label>

            <div className="relative">
              {key === "birthday" ? (
                <BirthdayDateInput
                  value={formData[key]}
                  readOnly
                  onChange={() => {}}
                />
              ) : (
                <div className="relative w-full">
                  <Input
                    type={type || "text"}
                    value={formData[key]}
                    readOnly
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="pr-10 focus:outline-none focus:ring-0 border-gray-200"
                  />
                  {icon && (
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                      {icon}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Account Status */}
        <div>
          <Label className="text-sm text-gray-500">Account Status</Label>
          <Select
            defaultValue={formData.status}
            onValueChange={(value) => handleChange("status", value)}
          >
            <SelectTrigger className="w-full focus:ring-0 focus:outline-none border-gray-200">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent className="z-50 bg-[#F6FAFD] rounded-xl shadow-md">
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
