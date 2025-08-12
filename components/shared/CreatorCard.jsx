import Image from "next/image";
import { MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu.jsx";
import { Eye } from "lucide-react";
import { formatDate } from "@/lib/helpers/dateUtils";

export function CreatorCard({ creator, onViewClick }) {
  return (
    <div className="bg-white px-5 py-4 rounded-xl shadow-sm flex items-center justify-between">
      {/* Left: Avatar + Name + Email */}
      <div className="flex items-center gap-4 min-w-[200px]">
        <Image
          src={creator?.avatar || "/png/avatar-1.png"}
          alt="avatar"
          width={48}
          height={48}
          className="rounded-full object-cover !h-[48px]" // overrides inherited auto
        />
        <div>
          <p className="text-sm font-semibold text-[#0A1629]">
            {/* {creator.username} */}
            {creator?.firstName || creator?.lastName
              ? `${creator.firstName || ""} ${creator.lastName || ""}`.trim()
              : "N/A"}
          </p>
          <p className="text-sm text-[#91929E]">{creator?.email}</p>
        </div>
      </div>

      {/* Center: Info group */}
      <div className="flex-1 flex justify-evenly text-sm text-[#0A1629]">
        <div className="text-center">
          <p className="text-sm text-[#91929E] mb-1">Gender</p>
          <p className="font-medium">{creator?.gender}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-[#91929E] mb-1">Birthday</p>
          <p className="font-medium">{formatDate(creator?.dob)}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-[#91929E] mb-1">Full age</p>
          <p className="font-medium">{creator?.age}</p>
        </div>
        <div className="text-center flex items-center gap-1">
          <div>
            <p className="text-sm text-[#91929E] mb-1">Coins</p>
            <div className="flex items-center justify-center gap-1">
              <Image
                src="/png/Hype-Live.png"
                alt="coin"
                width={14}
                height={14}
                className="object-contain"
              />
              <p className="font-medium">{creator?.coins}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Menu Icon */}
      <div className="pl-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 rounded-lg bg-gray-100 transition cursor-pointer">
              <MoreVertical className="text-[#91929E] w-5 h-5" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-32 rounded-xl border border-none shadow-none"
          >
            <DropdownMenuItem
              onClick={onViewClick}
              className="border border-none px-4 py-2 text-sm text-black bg-gray-300 hover:bg-gray-200 rounded-md cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              View
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
