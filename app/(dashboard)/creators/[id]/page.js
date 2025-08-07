"use client"; // 🟢 Add this to make it a Client Component

import CreatorProfilePage from "@/components/elements/creators/CreatorProfilePage";
import { useParams } from "next/navigation";
import React from "react";

const SingleCreatorProfile = () => {
  const { id: targetUserId } = useParams();

  return <CreatorProfilePage targetUserId={targetUserId} />;
};

export default SingleCreatorProfile;
