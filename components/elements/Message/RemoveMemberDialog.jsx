"use client";

import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useDispatch } from "react-redux";
import { removeParticipant } from "@/components/redux/slices/chatsSlice";
import { toast } from "sonner";

export default function RemoveMemberDialog({ 
  isOpen, 
  onClose, 
  member,
  groupName,
  conversationId 
}) {
  const dispatch = useDispatch();
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = async () => {
    if (!member || !conversationId) return;

    setIsRemoving(true);
    try {
      await dispatch(removeParticipant({ 
        conversationId, 
        userId: member.userId 
      })).unwrap();
      
      toast.success(`${member.username} has been removed from the group`);
      onClose();
    } catch (error) {
      toast.error(error?.message || 'Failed to remove member');
    } finally {
      setIsRemoving(false);
    }
  };

  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  if (!isOpen || !member) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md mx-4 shadow-xl border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="h-4 w-4 text-red-600" />
            </div>
            <h2 className="text-lg font-semibold text-[#0A1629]">Remove Member</h2>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose} 
            className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
            disabled={isRemoving}
          >
            <X className="h-4 w-4 text-gray-500" />
          </Button>
        </div>

        {/* Content */}
        <div className="px-6 py-6">
          {/* Member Info */}
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={member.avatar} alt={member.username} />
              <AvatarFallback className="text-sm">
                {initials(member.username)}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-base font-medium text-[#0A1629]">
                {member.username}
              </p>
              <p className="text-sm text-gray-500">
                @{member.username}
              </p>
            </div>
          </div>

          {/* Confirmation Message */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-red-800">
              Are you sure you want to remove <strong>{member.username}</strong> from the{" "}
              <strong>{groupName || "group"}</strong>? 
            </p>
            <p className="text-xs text-red-600 mt-2">
              This action cannot be undone. The member will lose access to all messages and files in this group.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 border-gray-200 hover:bg-gray-50 text-[#0A1629]"
            disabled={isRemoving}
          >
            Cancel
          </Button>
          <Button
            onClick={handleRemove}
            disabled={isRemoving}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white"
          >
            {isRemoving ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                Removing...
              </div>
            ) : (
              "Remove Member"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}