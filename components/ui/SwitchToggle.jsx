"use client";

import * as Switch from "@radix-ui/react-switch";

export default function SwitchToggle({ checked, onCheckedChange }) {
  return (
    <Switch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      className="w-[46px] h-[26px] bg-green-600 rounded-full relative data-[state=unchecked]:bg-gray-300 transition-colors"
    >
      <Switch.Thumb className="block w-[18px] h-[18px] bg-white rounded-full shadow-sm transition-transform translate-x-1 data-[state=checked]:translate-x-[22px]" />
    </Switch.Root>
  );
}
