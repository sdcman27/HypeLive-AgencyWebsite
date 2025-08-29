"use client";

import { useState, useEffect, useMemo } from "react";
import { X, Search, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useDispatch, useSelector } from "react-redux";
import { fetchAgencyUsers } from "@/components/redux/slices/agencyUsersSlice";
import { fetchAgencyRequests } from "@/components/redux/slices/agencyRequestsSlice";
import { addParticipants } from "@/components/redux/slices/chatsSlice";
import { toast } from "sonner";

export default function AddMembersDialog({ 
  isOpen, 
  onClose, 
  conversationId,
  existingParticipants = []
}) {
  const dispatch = useDispatch();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [agencyMembersExpanded, setAgencyMembersExpanded] = useState(true);
  const [pendingRequestsExpanded, setPendingRequestsExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const agencyId = useSelector((state) => state.agency.data?.agencyId);
  const { users: agencyUsers, loading: usersLoading } = useSelector((state) => state.agencyUsers);
  const { requests: agencyRequests, loading: requestsLoading } = useSelector((state) => state.agencyRequests);
  
  const agencyMembers = agencyUsers?.users || [];
  const agencyMembersLoading = usersLoading;
  const pendingUsers = agencyRequests?.pendingRequests || [];
  const pendingUsersLoading = requestsLoading;

  // Fetch available users when dialog opens
  useEffect(() => {
    if (isOpen && agencyId) {
      // Load current agency members
      if (!agencyUsers?.users || agencyUsers.users.length === 0) {
        dispatch(fetchAgencyUsers({ agencyId, page: 1, limit: 100 }));
      }
      
      // Load pending join requests
      if (!agencyRequests?.pendingRequests || agencyRequests.pendingRequests.length === 0) {
        dispatch(fetchAgencyRequests({ page: 1, limit: 100 }));
      }
    }
  }, [isOpen, agencyId, dispatch, agencyUsers, agencyRequests]);

  // Get existing participant IDs for filtering
  const existingParticipantIds = useMemo(() => {
    return existingParticipants.map(p => p.userId);
  }, [existingParticipants]);

  // Filter and search available users
  const { filteredAgencyMembers, filteredPendingUsers } = useMemo(() => {
    const searchLower = searchQuery.toLowerCase();
    
    const filterUser = (user) => {
      // Exclude existing participants
      if (existingParticipantIds.includes(user.id || user.userId)) {
        return false;
      }

      const matchesSearch = !searchQuery || 
        user.username?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.firstName?.toLowerCase().includes(searchLower) ||
        user.lastName?.toLowerCase().includes(searchLower);

      return matchesSearch;
    };

    return {
      filteredAgencyMembers: agencyMembers.filter(filterUser),
      filteredPendingUsers: pendingUsers.filter(filterUser)
    };
  }, [agencyMembers, pendingUsers, searchQuery, existingParticipantIds]);

  const handleUserSelect = (user) => {
    const userId = user.id || user.userId;
    const isSelected = selectedUsers.some(u => (u.id || u.userId) === userId);
    
    if (isSelected) {
      setSelectedUsers(prev => prev.filter(u => (u.id || u.userId) !== userId));
    } else {
      setSelectedUsers(prev => [...prev, user]);
    }
  };

  const handleSubmit = async () => {
    if (selectedUsers.length === 0) return;

    setIsSubmitting(true);
    try {
      const userIds = selectedUsers.map(user => user.id || user.userId);
      await dispatch(addParticipants({ 
        conversationId, 
        userIds 
      })).unwrap();
      
      toast.success(`${selectedUsers.length} member${selectedUsers.length > 1 ? 's' : ''} added successfully`);
      handleClose();
    } catch (error) {
      toast.error(error?.message || 'Failed to add members');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSearchQuery("");
    setSelectedUsers([]);
    setAgencyMembersExpanded(true);
    setPendingRequestsExpanded(false);
    onClose();
  };

  const isUserSelected = (user) => {
    const userId = user.id || user.userId;
    return selectedUsers.some(u => (u.id || u.userId) === userId);
  };

  const getDisplayName = (user) => {
    if (user.firstName || user.lastName) {
      return `${user.firstName || ''} ${user.lastName || ''}`.trim();
    }
    return user.username || user.email || 'Unknown User';
  };

  const initials = (name = "") =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg mx-4 max-h-[85vh] flex flex-col shadow-xl border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-[#0A1629]">Add Members</h2>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleClose} 
            className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
          >
            <X className="h-4 w-4 text-gray-500" />
          </Button>
        </div>

        {/* Search */}
        <div className="px-6 py-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="pl-10 border-gray-200 focus:border-[#247EFF] focus:ring-1 focus:ring-[#247EFF]/20 h-10"
            />
          </div>
          
          {selectedUsers.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-[#0A1629] font-medium mb-3">Selected ({selectedUsers.length})</p>
              <div className="flex flex-wrap gap-2">
                {selectedUsers.map((user) => (
                  <Badge
                    key={user.id || user.userId}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#247EFF]/10 text-[#247EFF] hover:bg-[#247EFF]/15 border-0"
                  >
                    {getDisplayName(user)}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUserSelect(user)}
                      className="h-4 w-4 p-0 hover:bg-[#247EFF]/20 rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {/* Agency Members Section */}
          {filteredAgencyMembers.length > 0 && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setAgencyMembersExpanded(!agencyMembersExpanded)}
                className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium text-[#0A1629]">
                    Agency Members
                  </div>
                  <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                    {filteredAgencyMembers.length}
                  </div>
                </div>
                {agencyMembersExpanded ? (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-500" />
                )}
              </button>

              {agencyMembersExpanded && (
                <div className="p-3 pt-0 space-y-1">
                {agencyMembersLoading ? (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-[#247EFF] border-t-transparent mx-auto mb-2"></div>
                    <p className="text-sm text-gray-500">Loading...</p>
                  </div>
                ) : filteredAgencyMembers.length === 0 ? (
                  <p className="text-sm text-gray-500 py-4 text-center">
                    No available agency members
                  </p>
                ) : (
                  filteredAgencyMembers.map((user) => {
                    const selected = isUserSelected(user);
                    return (
                      <div
                        key={user.id || user.userId}
                        onClick={() => handleUserSelect(user)}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[#247EFF]/5 border border-[#247EFF]/20'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={user.avatar} alt={getDisplayName(user)} />
                          <AvatarFallback className="text-xs">
                            {initials(getDisplayName(user))}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${
                            selected ? 'text-[#0A1629]' : 'text-[#0A1629]'
                          }`}>
                            {getDisplayName(user)}
                          </p>
                          <p className={`text-xs truncate ${
                            selected ? 'text-[#247EFF]' : 'text-gray-500'
                          }`}>
                            @{user.username}
                          </p>
                        </div>
                        {selected && (
                          <div className="w-4 h-4 bg-[#247EFF] rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full" />
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                </div>
              )}
            </div>
          )}

          {/* Pending Requests Section */}
          {filteredPendingUsers.length > 0 && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setPendingRequestsExpanded(!pendingRequestsExpanded)}
                className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium text-[#0A1629]">
                    Pending Join Requests
                  </div>
                  <div className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                    {filteredPendingUsers.length}
                  </div>
                </div>
                {pendingRequestsExpanded ? (
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-gray-500" />
                )}
              </button>

              {pendingRequestsExpanded && (
                <div className="p-3 pt-0 space-y-1">
                {pendingUsersLoading ? (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-[#247EFF] border-t-transparent mx-auto mb-2"></div>
                    <p className="text-sm text-gray-500">Loading...</p>
                  </div>
                ) : filteredPendingUsers.length === 0 ? (
                  <p className="text-sm text-gray-500 py-4 text-center">
                    No pending requests available
                  </p>
                ) : (
                  filteredPendingUsers.map((user) => {
                    const selected = isUserSelected(user);
                    return (
                      <div
                        key={user.id || user.userId}
                        onClick={() => handleUserSelect(user)}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[#247EFF]/5 border border-[#247EFF]/20'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={user.avatar} alt={getDisplayName(user)} />
                          <AvatarFallback className="text-xs">
                            {initials(getDisplayName(user))}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium truncate ${
                            selected ? 'text-[#0A1629]' : 'text-[#0A1629]'
                          }`}>
                            {getDisplayName(user)}
                          </p>
                          <p className={`text-xs truncate ${
                            selected ? 'text-[#247EFF]' : 'text-gray-500'
                          }`}>
                            @{user.username}
                          </p>
                        </div>
                        {selected && (
                          <div className="w-4 h-4 bg-[#247EFF] rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full" />
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <Button
            variant="outline"
            onClick={handleClose}
            className="flex-1 border-gray-200 hover:bg-gray-50 text-[#0A1629]"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={selectedUsers.length === 0 || isSubmitting}
            className="flex-1 bg-[#247EFF] hover:bg-[#247EFF]/90 text-white"
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                Adding...
              </div>
            ) : (
              `Add ${selectedUsers.length === 1 ? 'Member' : 'Members'}${selectedUsers.length > 0 ? ` (${selectedUsers.length})` : ''}`
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}