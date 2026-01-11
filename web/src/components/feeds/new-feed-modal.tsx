"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { addFeed, DEFAULT_WORKSPACE } from "@/lib/mock-data";
import type { FeedType } from "@/lib/types";

interface NewFeedModalProps {
  open: boolean;
  onClose: () => void;
}

const feedTypes: { value: FeedType; label: string }[] = [
  { value: "RSS", label: "RSS" },
  { value: "KEYWORDS", label: "Keywords" },
  { value: "YOUTUBE_CHANNEL", label: "YouTube Channel" },
  { value: "YOUTUBE_VIDEO_LIST", label: "YouTube Video List" },
  { value: "NEWS_QUERY", label: "News Query" },
  { value: "OTHER", label: "Other" },
];

export function NewFeedModal({ open, onClose }: NewFeedModalProps) {
  const [type, setType] = useState<FeedType>("RSS");
  const [name, setName] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Please enter a feed name");
      return;
    }

    addFeed({
      workspaceId: DEFAULT_WORKSPACE.id,
      type,
      name: name.trim(),
      configJson: JSON.stringify({}),
      isActive: true,
    });

    setName("");
    setType("RSS");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">New Feed</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Feed Type <span className="text-red-500">*</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as FeedType)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            >
              {feedTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter feed name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800">
            Configure feed settings (URLs, filters, frequency) after creation.
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Feed</Button>
        </div>
      </div>
    </div>
  );
}
