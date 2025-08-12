"use client";

import PendingRequestProfilePage from "@/components/elements/pending-request/PendingRequestProfilePage";
import { useParams } from "next/navigation";
import React from "react";

const SinglePendingRequestProfile = () => {
  const { id: targetUserId } = useParams();

  return <PendingRequestProfilePage targetUserId={targetUserId} />;
};

export default SinglePendingRequestProfile;
