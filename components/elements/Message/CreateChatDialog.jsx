"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { X, Search, Users, MessageCircle, ChevronDown, ChevronRight } from "lucide-react";
import { createConversation } from "@/components/redux/slices/chatsSlice";
import { fetchAgencyUsers } from "@/components/redux/slices/agencyUsersSlice";
import { fetchAgencyRequests } from "@/components/redux/slices/agencyRequestsSlice";
import { toast } from "sonner";

export default function CreateChatDialog({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { creating } = useSelector((state) => state.chats);
  const agencyId = useSelector((state) => state.agency?.data?.agencyId);
  const { users: agencyUsers, loading: usersLoading } = useSelector((state) => state.agencyUsers);
  const { requests: agencyRequests, loading: requestsLoading } = useSelector((state) => state.agencyRequests);

  const [chatType, setChatType] = useState("direct"); // "direct" or "group"
  const [groupName, setGroupName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [activeSection, setActiveSection] = useState("agency_members"); // "agency_members", "pending_requests", or null
  
  // Load users and requests when dialog opens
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

  // Transform agency members (current users) - memoized for performance
  const agencyMembers = useMemo(() => 
    agencyUsers?.users?.map(user => ({
      id: user.userId,
      username: user.username || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
      avatar: user.avatar,
      role: user.role || 'member',
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      type: 'agency_member',
      agencyId: user.agencyId || agencyId
    })) || [], [agencyUsers?.users, agencyId]
  );

  // Transform pending requests - memoized for performance  
  const pendingUsers = useMemo(() => 
    agencyRequests?.pendingRequests?.map(req => req.user).map(request => ({
      id: request.id,
      username: request.username || `${request.firstName || ''} ${request.lastName || ''}`.trim() || request.email,
      avatar: request.avatar,
      role: 'pending',
      firstName: request.firstName,
      lastName: request.lastName,
      email: request.email,
      type: 'pending_request',
      agencyId: null, // Pending users have null agencyId
      requestId: request.id
    })) || [], [agencyRequests?.pendingRequests]
  );

  // Combine both lists
  const availableUsers = useMemo(() => [
    ...agencyMembers,
    ...pendingUsers
  ], [agencyMembers, pendingUsers]);

  // Separate and filter users by type (memoized for performance)
  const { filteredAgencyMembers, filteredPendingUsers } = useMemo(() => {
    if (!availableUsers.length) return { filteredAgencyMembers: [], filteredPendingUsers: [] };
    
    const searchLower = searchQuery.toLowerCase();
    const selectedIds = selectedUsers.map(u => u.id);
    
    const filterUser = (user) => {
      const matchesSearch = !searchQuery || 
        user.username.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.firstName?.toLowerCase().includes(searchLower) ||
        user.lastName?.toLowerCase().includes(searchLower);
      
      return matchesSearch && !selectedIds.includes(user.id);
    };
    
    return {
      filteredAgencyMembers: agencyMembers.filter(filterUser),
      filteredPendingUsers: pendingUsers.filter(filterUser)
    };
  }, [availableUsers, agencyMembers, pendingUsers, searchQuery, selectedUsers]);

  const handleUserSelect = useCallback((user) => {
    if (chatType === "direct" && selectedUsers.length >= 1) {
      setSelectedUsers([user]);
    } else {
      setSelectedUsers(prev => [...prev, user]);
    }
  }, [chatType, selectedUsers.length]);

  const handleUserRemove = useCallback((userId) => {
    setSelectedUsers(prev => prev.filter(user => user.id !== userId));
  }, []);

  const handleChatTypeChange = useCallback((newType) => {
    setChatType(newType);
    if (newType === "direct" && selectedUsers.length > 1) {
      setSelectedUsers([selectedUsers[0]]);
    }
  }, [selectedUsers]);

  const handleCreateChat = async () => {
    if (selectedUsers.length === 0) {
      toast.error("Please select at least one user");
      return;
    }

    if (chatType === "direct" && selectedUsers.length !== 1) {
      toast.error("Direct messages require exactly one user");
      return;
    }

    if (chatType === "group" && !groupName.trim()) {
      toast.error("Please enter a group name");
      return;
    }

    if (!agencyId) {
      toast.error("Agency ID not found. Please try refreshing the page.");
      return;
    }

    try {
      // For direct messages, use the participant's name as the conversation name
      const conversationName = chatType === "group" 
        ? groupName.trim() 
        : selectedUsers.length > 0 
          ? selectedUsers[0].username 
          : null;
      
      await dispatch(createConversation({
        agencyId: agencyId,
        isGroup: chatType === "group",
        name: conversationName,
        participantIds: selectedUsers.map(user => user.id)
      })).unwrap();

      const successMessage = chatType === "group" 
        ? `Group chat "${groupName.trim()}" created successfully!`
        : selectedUsers.length > 0 
          ? `Direct message with ${selectedUsers[0].username} created successfully!`
          : "Chat created successfully!";
      
      toast.success(successMessage);
      handleClose();
    } catch (error) {
      toast.error(error?.message || "Failed to create chat");
    }
  };

  const handleClose = () => {
    setGroupName("");
    setSearchQuery("");
    setSelectedUsers([]);
    setChatType("direct");
    setActiveSection(null);
    onClose();
  };

  const toggleSection = useCallback((section) => {
    setActiveSection(current => current === section ? null : section);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg mx-4 max-h-[85vh] flex flex-col shadow-xl border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-[#0A1629]">Create New Chat</h2>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleClose} 
            className="h-8 w-8 p-0 hover:bg-gray-100 rounded-full"
          >
            <X className="h-4 w-4 text-gray-500" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {/* Chat Type Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-[#0A1629]">Chat Type</Label>
            <div className="flex gap-1 p-1 bg-gray-100 rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleChatTypeChange("direct")}
                className={`flex-1 h-9 transition-all duration-200 ${
                  chatType === "direct" 
                    ? "bg-white shadow-sm text-[#247EFF] font-medium" 
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Direct
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleChatTypeChange("group")}
                className={`flex-1 h-9 transition-all duration-200 ${
                  chatType === "group" 
                    ? "bg-white shadow-sm text-[#247EFF] font-medium" 
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Users className="h-4 w-4 mr-2" />
                Group
              </Button>
            </div>
          </div>

          {/* Group Name (only for group chats) */}
          {chatType === "group" && (
            <div className="space-y-2 animate-in fade-in duration-200">
              <Label htmlFor="groupName" className="text-sm font-medium text-[#0A1629]">
                Group Name
              </Label>
              <Input
                id="groupName"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Enter group name..."
                className="border-gray-200 focus:border-[#247EFF] focus:ring-1 focus:ring-[#247EFF]/20 h-10"
              />
            </div>
          )}

          {/* User Search */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-[#0A1629]">
              {chatType === "direct" ? "Search User" : "Search Participants"}
            </Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="pl-10 border-gray-200 focus:border-[#247EFF] focus:ring-1 focus:ring-[#247EFF]/20 h-10"
              />
            </div>
          </div>

          {/* Selected Users */}
          {selectedUsers.length > 0 && (
            <div className="space-y-2 animate-in fade-in duration-200">
              <Label className="text-sm font-medium text-[#0A1629]">Selected Users</Label>
              <div className="flex flex-wrap gap-2">
                {selectedUsers.map((user) => (
                  <Badge
                    key={user.id}
                    className="flex items-center gap-2 px-3 py-1.5 bg-[#247EFF]/10 text-[#247EFF] hover:bg-[#247EFF]/15 border-0"
                  >
                    <Avatar className="h-4 w-4">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="text-xs bg-[#247EFF] text-white">
                        {user.username ? user.username[0].toUpperCase() : 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs font-medium">{user.username}</span>
                    {user.type === 'pending_request' && (
                      <span className="text-xs bg-orange-200 text-orange-700 px-1 py-0.5 rounded">
                        P
                      </span>
                    )}
                    <button
                      onClick={() => handleUserRemove(user.id)}
                      className="text-[#247EFF]/60 hover:text-[#247EFF] transition-colors ml-1"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Available Users */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-[#0A1629]">Available Users</Label>
            
            {(usersLoading || requestsLoading) ? (
              <div className="text-sm text-gray-500 text-center py-8 border border-gray-100 rounded-lg">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-[#247EFF] border-t-transparent mx-auto mb-2"></div>
                Loading users...
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {/* Agency Members Section */}
                {filteredAgencyMembers.length > 0 && (
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleSection("agency_members")}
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
                      {activeSection === "agency_members" ? (
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                      )}
                    </button>
                    
                    {activeSection === "agency_members" && (
                      <div className="border-t border-gray-200">
                        {filteredAgencyMembers.map((user, index) => (
                          <div
                            key={`member-${user.id}`}
                            onClick={() => handleUserSelect(user)}
                            className={`flex items-center gap-3 p-3 cursor-pointer transition-all duration-150 hover:bg-gray-50 ${
                              index < filteredAgencyMembers.length - 1 ? 'border-b border-gray-100' : ''
                            }`}
                          >
                            <Avatar className="h-8 w-8 flex-shrink-0">
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback className="bg-[#247EFF] text-white">
                                {user.username ? user.username[0].toUpperCase() : 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[#0A1629] truncate">{user.username}</p>
                              <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                            <div className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                              Active
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Pending Requests Section */}
                {filteredPendingUsers.length > 0 && (
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleSection("pending_requests")}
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
                      {activeSection === "pending_requests" ? (
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                      )}
                    </button>
                    
                    {activeSection === "pending_requests" && (
                      <div className="border-t border-gray-200">
                        {filteredPendingUsers.map((user, index) => (
                          <div
                            key={`pending-${user.id}`}
                            onClick={() => handleUserSelect(user)}
                            className={`flex items-center gap-3 p-3 cursor-pointer transition-all duration-150 hover:bg-gray-50 ${
                              index < filteredPendingUsers.length - 1 ? 'border-b border-gray-100' : ''
                            }`}
                          >
                            <Avatar className="h-8 w-8 flex-shrink-0">
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback className="bg-orange-500 text-white">
                                {user.username ? user.username[0].toUpperCase() : 'U'}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[#0A1629] truncate">{user.username}</p>
                              <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                            <div className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                              Pending
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                {/* No Users Found */}
                {filteredAgencyMembers.length === 0 && filteredPendingUsers.length === 0 && (
                  <div className="text-sm text-gray-500 text-center py-8 border border-gray-100 rounded-lg">
                    {searchQuery ? "No users found matching your search" : "No users available for chat"}
                  </div>
                )}
                
                {/* Show hint when both sections are collapsed */}
                {(filteredAgencyMembers.length > 0 || filteredPendingUsers.length > 0) && !activeSection && (
                  <div className="text-xs text-gray-400 text-center py-4">
                    Click on a section above to expand and select users
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50">
          <Button 
            variant="outline" 
            onClick={handleClose} 
            disabled={creating}
            className="border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreateChat}
            disabled={creating || selectedUsers.length === 0}
            className="bg-[#247EFF] hover:bg-[#1f6fe0] text-white shadow-sm min-w-[120px]"
          >
            {creating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Creating...
              </>
            ) : (
              "Create Chat"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}