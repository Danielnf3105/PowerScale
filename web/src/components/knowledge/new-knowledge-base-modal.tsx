"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { addKnowledgeBase, DEFAULT_WORKSPACE } from "@/lib/mock-data";

interface NewKnowledgeBaseModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewKnowledgeBaseModal({ open, onClose }: NewKnowledgeBaseModalProps) {
  const [name, setName] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Please enter a knowledge base name");
      return;
    }

    addKnowledgeBase({
      workspaceId: DEFAULT_WORKSPACE.id,
      name: name.trim(),
    });

    setName("");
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
          <h2 className="text-lg font-semibold text-gray-900">New Knowledge Base</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter knowledge base name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Knowledge Base</Button>
        </div>
      </div>
    </div>
  );
}
