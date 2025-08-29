"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAnnouncementsHeight } from "@/hooks/useViewportHeight";
import ChatHeader from "./ChatHeader";
import AnnouncementSidebar from "./AnnouncementSidebar";
import {
  listAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  deleteAnnouncement,
  createDraft,
  updateDraftTitle,
  updateDraftDescription,
  updateDraftTTL,
  clearDraft,
} from "@/components/redux/slices/announcementsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Trash2 } from "lucide-react";
import { toast } from "sonner";

// Constants
const DEFAULT_TTL_DAYS = 10;
const AUTO_FOCUS_DELAY = 100;

export default function Announcement() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((s) => s.announcements.list);
  const detail = useSelector((s) => s.announcements.detail.item);
  const draft = useSelector((s) => s.announcements.draft);
  const creating = useSelector((s) => s.announcements.creating);
  const deleting = useSelector((s) => s.announcements.deleting);

  const [selectedId, setSelectedId] = useState(null);
  const [draftDescription, setDraftDescription] = useState('');
  const [draftTTL, setDraftTTL] = useState(DEFAULT_TTL_DAYS);
  const descriptionTextareaRef = useRef(null);
  const dynamicHeight = useAnnouncementsHeight();

  useEffect(() => {
    dispatch(listAnnouncements()).unwrap().catch(() => {});
  }, [dispatch]);

  useEffect(() => {
    if (!selectedId && items.length > 0) setSelectedId(items[0].id);
  }, [items, selectedId]);

  useEffect(() => {
    if (selectedId && !selectedId.startsWith('draft_')) {
      dispatch(getAnnouncementById(selectedId));
    } else if (selectedId && selectedId.startsWith('draft_')) {
      // Handle draft selection - get draft from state
      const selectedDraft = draft && draft.id === selectedId ? draft : null;
      if (selectedDraft) {
        setDraftDescription(selectedDraft.description || '');
        setDraftTTL(selectedDraft.ttlDays || DEFAULT_TTL_DAYS);
      }
    }
  }, [selectedId, dispatch, draft]);

  const pillDate = useMemo(() => {
    // Don't show date for drafts
    if (selectedId?.startsWith('draft_')) {
      return "";
    }
    const dt = detail?.createdAt ? new Date(detail.createdAt) : null;
    return dt ? dt.toLocaleDateString(undefined, { dateStyle: "medium" }) : "";
  }, [detail, selectedId]);
  
  const currentTitle = useMemo(() => {
    if (selectedId?.startsWith('draft_')) {
      return draft?.title || ''; // Return empty string for drafts without title
    }
    return detail?.title || '';
  }, [selectedId, draft, detail]);
  
  const isDraftSelected = selectedId?.startsWith('draft_') && draft?.id === selectedId;

  const handleCreate = () => {
    dispatch(createDraft());
  };
  
  // Auto-select new draft when it's created
  useEffect(() => {
    if (draft && !selectedId?.startsWith('draft_')) {
      setSelectedId(draft.id);
    }
  }, [draft, selectedId]);

  // Auto-focus description textarea when draft title is saved
  useEffect(() => {
    if (isDraftSelected && draft?.title?.trim() && descriptionTextareaRef.current) {
      const focusTimeout = setTimeout(() => {
        descriptionTextareaRef.current?.focus();
      }, AUTO_FOCUS_DELAY);
      
      return () => clearTimeout(focusTimeout);
    }
  }, [isDraftSelected, draft?.title]);


  const handleCancelDraft = (draftId) => {
    dispatch(clearDraft());
    // Select next available item
    const nextItem = items.find(item => !item.isDraft);
    setSelectedId(nextItem?.id || null);
  };

  const handleDeleteDraft = (draftId) => {
    if (confirm('Are you sure you want to delete this draft?')) {
      handleCancelDraft(draftId);
    }
  };

  const handleSendAnnouncement = async () => {
    // Validation
    if (!draft || !draft.title?.trim()) {
      toast.error('Please add a title first');
      return;
    }
    
    
    try {
      const announcementData = {
        title: draft.title.trim(),
        description: draftDescription.trim(),
        ttlDays: draftTTL
      };
      
      const result = await dispatch(createAnnouncement(announcementData)).unwrap();
      
      toast.success('Announcement created successfully!');
      
      // Reset draft state
      setDraftDescription('');
      setDraftTTL(DEFAULT_TTL_DAYS);
      
      // Select the newly created announcement
      if (result?.id) {
        setSelectedId(result.id);
      }
    } catch (error) {
      toast.error(error?.message || 'Failed to create announcement');
    }
  };

  const handleDelete = async () => {
    if (!detail?.id) return;
    
    const confirmed = confirm("Delete this announcement?");
    if (!confirmed) return;
    
    try {
      await dispatch(deleteAnnouncement(detail.id)).unwrap();
      toast.success("Announcement deleted");
      
      // Select next available item after deletion
      const nextItem = items.find((item) => item.id !== detail.id);
      setSelectedId(nextItem?.id || null);
    } catch (error) {
      toast.error(error?.message || "Failed to delete (need manager role?)");
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-[#0A1629] hidden lg:block mb-6">
        Announcements
      </h1>
      <div className="w-full bg-white rounded-[12px] border border-[#EAECF0] shadow-[0_6px_58px_0_rgba(196,203,214,0.10)] flex flex-col sm:flex-row overflow-hidden mx-auto" style={{ height: dynamicHeight }}>
        <AnnouncementSidebar
          items={items}
          loading={loading}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onCreate={creating || draft ? undefined : handleCreate}
        />

        <div className="flex-1 flex flex-col min-h-0">
          <ChatHeader 
            title={currentTitle} 
            pillDate={pillDate} 
            isDraft={isDraftSelected}
            onSaveTitle={(title) => dispatch(updateDraftTitle(title))}
            onCancelDraft={() => handleCancelDraft(draft?.id)}
          />

          <div className="flex-1 overflow-y-auto p-4">
            {isDraftSelected ? (
              <div className="space-y-4">
                <div className="text-sm text-gray-600">
                  {draft?.title ? 
                    "Add your announcement description below and click send to publish." : 
                    "Please add a title first in the header above."
                  }
                </div>
                {draft?.description && (
                  <div className="text-sm text-[#0A1629] whitespace-pre-wrap border-l-4 border-blue-200 pl-4 bg-blue-50 p-3 rounded">
                    {draft.description}
                  </div>
                )}
              </div>
            ) : detail ? (
              <div className="space-y-4">
                <div className="text-sm text-[#0A1629] whitespace-pre-wrap">
                  {detail.description}
                </div>
                <div className="text-xs text-[#91929E]">
                  {detail.expiresAt && (
                    <span>
                      Expires: {new Date(detail.expiresAt).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-sm text-gray-500">
                {loading ? "Loading…" : "Select an announcement"}
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 p-3">
            {isDraftSelected && draft?.title ? (
              <div className="space-y-3">
                <Textarea
                  ref={descriptionTextareaRef}
                  value={draftDescription}
                  onChange={(e) => setDraftDescription(e.target.value)}
                  placeholder="Write your announcement description..."
                  className="min-h-[80px] resize-none"
                />
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-gray-600">TTL (days):</label>
                    <Input
                      type="number"
                      value={draftTTL}
                      onChange={(e) => setDraftTTL(parseInt(e.target.value) || DEFAULT_TTL_DAYS)}
                      min="1"
                      max="365"
                      className="w-20 h-8 text-sm border-gray-300 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex-1" />
                  <Button
                    variant="outline"
                    onClick={() => handleDeleteDraft(draft.id)}
                    disabled={creating}
                    className="text-red-600 border-red-200 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Draft
                  </Button>
                  <Button
                    onClick={handleSendAnnouncement}
                    disabled={creating}
                    className="bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                  >
                    {creating ? (
                      "Sending..."
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </>
                    )}
                  </Button>
                </div>
              </div>
            ) : !isDraftSelected && detail?.id ? (
              <div className="flex items-center justify-end gap-2">
                <Button
                  variant="destructive"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="rounded-xl bg-red-600 hover:bg-red-700 text-white cursor-pointer"
                >
                  {deleting ? "Deleting…" : "Delete"}
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
