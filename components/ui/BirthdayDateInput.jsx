// import { useRef } from "react";
// import { CalendarIcon } from "lucide-react";
// import { Input } from "@/components/ui/input"; // Your Input component

// export const BirthdayDateInput = ({ formData, handleChange, keyName }) => {
//   const inputRef = useRef(null);

//   const openCalendar = () => {
//     if (inputRef.current?.showPicker) {
//       inputRef.current.showPicker(); // Chrome, Edge support
//     } else {
//       inputRef.current?.focus(); // Fallback for Safari/Firefox
//     }
//   };

//   return (
//     <div className="relative w-full">
//       <Input
//         type="date"
//         ref={inputRef}
//         value={formData[keyName]}
//         onChange={(e) => handleChange(keyName, e.target.value)}
//         className="pr-10 focus:outline-none focus:ring-0 border-gray-200"
//       />
//       <CalendarIcon
//         className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 cursor-pointer"
//         onClick={openCalendar}
//       />
//     </div>
//   );
// };

"use client";

import { useRef } from "react";
import { CalendarIcon } from "lucide-react";
import { Input } from "@/components/ui/input";

export const BirthdayDateInput = ({ value, onChange }) => {
  const inputRef = useRef(null);

  const openCalendar = () => {
    if (inputRef.current?.showPicker) {
      inputRef.current.showPicker();
    } else {
      inputRef.current?.focus();
    }
  };

  return (
    <div className="relative w-full">
      <Input
        type="date"
        ref={inputRef}
        value={value}
        onChange={onChange}
        className="pr-10 focus:outline-none focus:ring-0 border-gray-200"
      />
      <CalendarIcon
        className="absolute right-3 top-3 h-4 w-4 text-gray-400 cursor-pointer"
        onClick={openCalendar}
      />
    </div>
  );
};
