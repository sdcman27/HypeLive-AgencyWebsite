"use client";

export default function ChatHeader({ title, pillDate }) {
  return (
    <>
      <div className="bg-white border-b border-gray-200 p-[26px] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <p className="text-base font-bold text-[#0A1629]">{title}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-center">
            <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {pillDate}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
