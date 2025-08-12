"use client";

import { ClipLoader } from "react-spinners";

const Loader = ({ size, inline = false }) => {
  return inline ? (
    <ClipLoader color="#fff" size={size} />
  ) : (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 z-50">
      <ClipLoader color="#083344" size={size} />
    </div>
  );
};

export default Loader;
