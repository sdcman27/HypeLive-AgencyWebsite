import Image from "next/image";

export function TopFollowersCard({ name, avatar, coins, status }) {
  return (
    <div className="rounded-[24px] bg-white shadow-[0_6px_58px_rgba(196,203,214,0.1)] p-1">
      <div className="rounded-[24px] bg-[#F4F9FD] p-6 flex flex-col items-center text-center gap-3">
        <div className="rounded-full p-[2px] bg-white ring-2 ring-blue-500">
          <Image
            src={avatar}
            alt={"avatar"}
            width={50}
            height={50}
            className="rounded-full object-cover w-full h-full aspect-square"
          />
        </div>
        <p className="text-base font-semibold text-[#0A1629]">{name}</p>
        <div className="flex items-center gap-1 text-sm text-[#0A1629]">
          <Image src="/png/Hype-Live.png" alt="coin" width={18} height={18} />
          {coins}
        </div>
        <p className="text-sm text-[#0A1629] opacity-60">{status}</p>
      </div>
    </div>
  );
}
