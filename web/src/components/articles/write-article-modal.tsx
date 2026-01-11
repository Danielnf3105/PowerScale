"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DEFAULT_CAMPAIGN, addArticle } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

interface WriteArticleModalProps {
  open: boolean;
  onClose: () => void;
}

export function WriteArticleModal({ open, onClose }: WriteArticleModalProps) {
  const [mode, setMode] = useState<"scratch" | "link" | null>(null);
  const [url, setUrl] = useState("");
  const router = useRouter();

  if (!open) return null;

  const handleWriteFromScratch = () => {
    // Create a new draft article
    const article = addArticle({
      workspaceId: "default-workspace",
      campaignId: DEFAULT_CAMPAIGN.id,
      type: "REWRITE",
      status: "DRAFT",
      title: "Untitled Article",
      primaryKeyword: null,
      contentHtml: "",
      contentMd: "",
      featuredImage: null,
      sourceMetaJson: JSON.stringify({ mode: "scratch" }),
      knowledgeBaseIdUsed: null,
    });

    onClose();
    router.push(`/dashboard/batches/editor?articleId=${article.id}`);
  };

  const handleStartFromLink = async () => {
    if (!url.trim()) {
      alert("Please enter a URL");
      return;
    }

    // In a real app, this would scrape and process the URL
    // For now, create a draft with the URL
    const article = addArticle({
      workspaceId: "default-workspace",
      campaignId: DEFAULT_CAMPAIGN.id,
      type: "REWRITE",
      status: "DRAFT",
      title: "Imported Article",
      primaryKeyword: null,
      contentHtml: `<p>Content imported from: ${url}</p>`,
      contentMd: `Content imported from: ${url}`,
      featuredImage: null,
      sourceMetaJson: JSON.stringify({ mode: "link", url }),
      knowledgeBaseIdUsed: null,
    });

    onClose();
    router.push(`/dashboard/batches/editor?articleId=${article.id}`);
  };

  if (mode === "link") {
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
            <h2 className="text-lg font-semibold text-gray-900">Start from a Link</h2>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Enter URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/article"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
            <Button variant="outline" onClick={() => setMode(null)}>
              Back
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleStartFromLink}>Import</Button>
          </div>
        </div>
      </div>
    );
  }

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
          <h2 className="text-lg font-semibold text-gray-900">Write Article</h2>
        </div>
        <div className="p-6 space-y-3">
          <button
            onClick={handleWriteFromScratch}
            className="w-full rounded-lg border border-gray-200 p-4 text-left hover:bg-gray-50"
          >
            <div className="font-medium text-gray-900">Write from Scratch</div>
            <div className="mt-1 text-sm text-gray-600">Start with a blank editor</div>
          </button>
          <button
            onClick={() => setMode("link")}
            className="w-full rounded-lg border border-gray-200 p-4 text-left hover:bg-gray-50"
          >
            <div className="font-medium text-gray-900">Start from a Link</div>
            <div className="mt-1 text-sm text-gray-600">
              Import content from a URL and rewrite it
            </div>
          </button>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
