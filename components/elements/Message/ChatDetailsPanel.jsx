"use client";

import { useState, useEffect } from "react";
import { X, MapPin, Calendar, Users, Clock, ExternalLink, Plus, UserMinus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useDispatch, useSelector } from "react-redux";
import { fetchAgencyUserDetail } from "@/components/redux/slices/agencyUsersSlice";
import { formatDate } from "@/lib/helpers/dateUtils";
import Image from "next/image";
import AddMembersDialog from "./AddMembersDialog";
import RemoveMemberDialog from "./RemoveMemberDialog";

export default function ChatDetailsPanel({ 
  isOpen, 
  onClose, 
  conversationDetails, 
  currentUser 
}) {
  const dispatch = useDispatch();
  const agencyId = useSelector((state) => state.agency.data?.agencyId);
  const userDetail = useSelector((state) => state.agencyUsers?.userDetail?.userDetails);
  const userDetailLoading = useSelector((state) => state.agencyUsers?.loading);
  
  const [targetUser, setTargetUser] = useState(null);
  const [showAddMembersDialog, setShowAddMembersDialog] = useState(false);
  const [showRemoveMemberDialog, setShowRemoveMemberDialog] = useState(false);
  const [memberToRemove, setMemberToRemove] = useState(null);

  // For direct messages, find the other participant
  useEffect(() => {
    if (conversationDetails && !conversationDetails.isGroup) {
      const otherParticipant = conversationDetails.participants?.find(
        p => p.userId !== currentUser?.id && p.userId !== currentUser?.userId
      );
      setTargetUser(otherParticipant);
      
      // Fetch detailed user info if we have the participant
      if (otherParticipant && agencyId) {
        dispatch(fetchAgencyUserDetail({ 
          agencyId, 
          targetUserId: otherParticipant.userId 
        }));
      }
    }
  }, [conversationDetails, currentUser, dispatch, agencyId]);

  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  // Open creator profile in new tab
  const openCreatorProfile = (userId) => {
    window.open(`/creators/${userId}`, '_blank');
  };

  // Handle remove member
  const handleRemoveMember = (member) => {
    setMemberToRemove(member);
    setShowRemoveMemberDialog(true);
  };

  const handleCloseRemoveMemberDialog = () => {
    setShowRemoveMemberDialog(false);
    setMemberToRemove(null);
  };

  if (!isOpen) return null;

  const isGroup = conversationDetails?.isGroup;
  const participantCount = conversationDetails?.participants?.length || 0;

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          {isGroup ? "Group Details" : "Contact Details"}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="h-8 w-8 p-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Profile Section */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            {isGroup ? (
              <div className="w-20 h-20 rounded-full bg-blue-500 text-white text-2xl font-bold flex items-center justify-center">
                {initials(conversationDetails.name || "Group")}
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full overflow-hidden">
                <Image
                  src={targetUser?.avatar || userDetail?.avatar || "/png/avatar-1.png"}
                  width={80}
                  height={80}
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <h4 className="text-xl font-bold text-gray-900">
              {isGroup 
                ? conversationDetails.name || "Unnamed Group"
                : userDetail 
                  ? `${userDetail.firstName || ""} ${userDetail.lastName || ""}`.trim() || targetUser?.username || "Unknown User"
                  : targetUser?.username || "Loading..."
              }
            </h4>
            {!isGroup && targetUser && (
              <>
                <p className="text-sm text-gray-500 mt-1">@{targetUser.username}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openCreatorProfile(targetUser.userId)}
                  className="mt-2 h-8 px-3 text-xs cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View Profile
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Details Section */}
        {isGroup ? (
          /* Group Details */
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Users className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Participants</span>
              <Badge variant="secondary">{participantCount}</Badge>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Calendar className="h-4 w-4 text-gray-400" />
              <div>
                <span className="text-gray-600">Created</span>
                <p className="text-gray-900 font-medium">
                  {formatDate(conversationDetails.createdAt)}
                </p>
              </div>
            </div>

            {/* Participants List */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h5 className="text-sm font-medium text-gray-900">Members</h5>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAddMembersDialog(true)}
                  className="h-6 w-6 p-0 hover:bg-blue-50 cursor-pointer"
                  title="Add members"
                >
                  <Plus className="h-4 w-4 text-blue-600" />
                </Button>
              </div>
              <div className="space-y-2">
                {conversationDetails.participants?.map((participant) => {
                  const isManager = participant.role === 'manager';
                  const isCurrentUser = participant.userId === currentUser?.id || participant.userId === currentUser?.userId;
                  const isClickable = !isManager;
                  const canRemove = !isManager && !isCurrentUser;
                  
                  return (
                    <div 
                      key={participant.userId} 
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 group"
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={participant.avatar} alt={participant.username} />
                        <AvatarFallback className="text-xs">
                          {initials(participant.username)}
                        </AvatarFallback>
                      </Avatar>
                      <div 
                        className={`flex-1 min-w-0 ${isClickable ? 'cursor-pointer' : ''}`}
                        onClick={isClickable ? () => openCreatorProfile(participant.userId) : undefined}
                        title={isClickable ? "Click to view profile" : undefined}
                      >
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-medium text-gray-900 truncate ${
                            isClickable ? 'hover:text-blue-600' : ''
                          }`}>
                            {participant.username}
                            {isCurrentUser && (
                              <span className="text-xs text-gray-500 ml-1">(You)</span>
                            )}
                          </p>
                          {isClickable && (
                            <ExternalLink className="w-3 h-3 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          )}
                        </div>
                        {isManager && (
                          <Badge variant="outline" className="text-xs">Manager</Badge>
                        )}
                      </div>
                      
                      {/* Remove Member Button */}
                      {canRemove && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveMember(participant)}
                          className="h-6 w-6 p-0 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                          title={`Remove ${participant.username} from group`}
                        >
                          <UserMinus className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* User Details */
          <div className="space-y-4">
            {userDetailLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                    <div className="h-8 bg-gray-100 rounded"></div>
                  </div>
                ))}
              </div>
            ) : userDetail ? (
              <>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <div>
                    <span className="text-gray-600">Start Date</span>
                    <p className="text-gray-900 font-medium">
                      {formatDate(userDetail.joinedAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <Users className="h-4 w-4 text-gray-400" />
                  <div>
                    <span className="text-gray-600">Total Followers</span>
                    <p className="text-gray-900 font-medium">
                      {userDetail.followers?.toLocaleString() || "0"}
                    </p>
                  </div>
                </div>

                {userDetail.location && (
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <div>
                      <span className="text-gray-600">Location</span>
                      <p className="text-gray-900 font-medium">{userDetail.location}</p>
                    </div>
                  </div>
                )}

                {userDetail.dob && (
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <div>
                      <span className="text-gray-600">Birthday</span>
                      <p className="text-gray-900 font-medium">
                        {formatDate(userDetail.dob)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 text-sm">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <div>
                    <span className="text-gray-600">Total Hours Streamed</span>
                    <p className="text-gray-900 font-medium">
                      {userDetail.totalHoursStreamed || "0"} hours
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className={`w-3 h-3 rounded-full ${
                    userDetail.isSuspended ? 'bg-red-500' : 'bg-green-500'
                  }`} />
                  <div>
                    <span className="text-gray-600">Account Status</span>
                    <p className={`font-medium ${
                      userDetail.isSuspended ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {userDetail.isSuspended ? 'Inactive' : 'Active'}
                    </p>
                  </div>
                </div>

                {userDetail.totalCoins && (
                  <div className="flex items-center gap-3 text-sm">
                    <Image src="/png/Hype-Live.png" alt="coin" width={16} height={16} />
                    <div>
                      <span className="text-gray-600">Total Coins</span>
                      <p className="text-gray-900 font-medium">
                        {userDetail.totalCoins?.toLocaleString() || "0"}
                      </p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <p>Unable to load user details</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Members Dialog */}
      {isGroup && (
        <AddMembersDialog
          isOpen={showAddMembersDialog}
          onClose={() => setShowAddMembersDialog(false)}
          conversationId={conversationDetails?.id}
          existingParticipants={conversationDetails?.participants || []}
        />
      )}

      {/* Remove Member Dialog */}
      {isGroup && (
        <RemoveMemberDialog
          isOpen={showRemoveMemberDialog}
          onClose={handleCloseRemoveMemberDialog}
          member={memberToRemove}
          groupName={conversationDetails?.name}
          conversationId={conversationDetails?.id}
        />
      )}
    </div>
  );
}