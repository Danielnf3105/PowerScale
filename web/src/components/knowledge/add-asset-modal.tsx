"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { addKnowledgeAsset } from "@/lib/mock-data";
import type { KnowledgeAssetType } from "@/lib/types";

interface AddAssetModalProps {
  open: boolean;
  onClose: () => void;
  knowledgeBaseId: string;
}

export function AddAssetModal({ open, onClose, knowledgeBaseId }: AddAssetModalProps) {
  const [type, setType] = useState<KnowledgeAssetType>("WEBSITE");
  const [source, setSource] = useState("");

  if (!open || !knowledgeBaseId) return null;

  const handleSubmit = () => {
    if (!source.trim()) {
      alert("Please enter a source");
      return;
    }

    addKnowledgeAsset({
      knowledgeBaseId,
      type,
      source: source.trim(),
      metadataJson: JSON.stringify({}),
      status: "PROCESSING",
    });

    setSource("");
    setType("WEBSITE");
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
          <h2 className="text-lg font-semibold text-gray-900">Add Asset</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Asset Type <span className="text-red-500">*</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as KnowledgeAssetType)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            >
              <option value="WEBSITE">Website</option>
              <option value="PDF">PDF</option>
              <option value="PLAIN_TEXT">Plain Text</option>
              <option value="YOUTUBE_CHANNEL">YouTube Channel</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {type === "WEBSITE" || type === "YOUTUBE_CHANNEL"
                ? "URL"
                : type === "PDF"
                  ? "Upload PDF"
                  : "Text"}
              <span className="text-red-500">*</span>
            </label>
            {type === "PDF" ? (
              <div className="rounded-lg border-2 border-dashed border-gray-300 p-4 text-center">
                <Button variant="outline" onClick={() => alert("File upload coming soon")}>
                  Upload PDF
                </Button>
              </div>
            ) : (
              <input
                type={type === "WEBSITE" || type === "YOUTUBE_CHANNEL" ? "url" : "text"}
                placeholder={
                  type === "WEBSITE" || type === "YOUTUBE_CHANNEL"
                    ? "Enter URL"
                    : "Enter text"
                }
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Asset</Button>
        </div>
      </div>
    </div>
  );
}
