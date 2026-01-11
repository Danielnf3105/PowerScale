"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DEFAULT_CAMPAIGN, addArticle } from "@/lib/mock-data";

interface YouTubeToBlogModalProps {
  open: boolean;
  onClose: () => void;
}

export function YouTubeToBlogModal({ open, onClose }: YouTubeToBlogModalProps) {
  const [urls, setUrls] = useState<string[]>([""]);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!open) return null;

  const handleAddRow = () => {
    setUrls([...urls, ""]);
  };

  const handleRemoveRow = (index: number) => {
    setUrls(urls.filter((_, i) => i !== index));
  };

  const handleUrlChange = (index: number, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const isValidYouTubeUrl = (url: string): boolean => {
    const patterns = [
      /^https?:\/\/(www\.)?youtube\.com\/watch\?v=[\w-]+/,
      /^https?:\/\/youtu\.be\/[\w-]+/,
    ];
    return patterns.some((pattern) => pattern.test(url));
  };

  const extractVideoId = (url: string): string | null => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
    return match ? match[1] : null;
  };

  const handleSubmit = async () => {
    const validUrls = urls.filter((url) => url.trim() && isValidYouTubeUrl(url.trim()));
    if (validUrls.length === 0) {
      alert("Please enter at least one valid YouTube URL");
      return;
    }

    setIsGenerating(true);

    // Generate articles for each URL
    for (const url of validUrls) {
      const videoId = extractVideoId(url);
      const mockContent = `# Blog Post from YouTube Video

## Introduction

This article was generated from a YouTube video.

Video URL: ${url}

## Main Content

[AI-generated blog post content based on the video transcript would appear here]

## Key Takeaways

- Point 1
- Point 2
- Point 3

## Conclusion

This article summarizes the key points from the video.`;

      addArticle({
        workspaceId: "default-workspace",
        campaignId: DEFAULT_CAMPAIGN.id,
        type: "YOUTUBE_TO_BLOG",
        status: "GENERATED",
        title: `Blog Post from YouTube Video ${videoId || ""}`,
        primaryKeyword: null,
        contentHtml: mockContent.replace(/\n/g, "<br />"),
        contentMd: mockContent,
        featuredImage: null,
        sourceMetaJson: JSON.stringify({ youtubeUrl: url, videoId }),
        knowledgeBaseIdUsed: null,
      });
    }

    setIsGenerating(false);
    onClose();
    setUrls([""]);
    window.location.href = "/dashboard/batches/articles";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Add YouTube to Blogpost</h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-3">
            {urls.map((url, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Enter YouTube Video URL"
                    value={url}
                    onChange={(e) => handleUrlChange(index, e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
                <button
                  onClick={() => handleRemoveRow(index)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={handleAddRow}
            className="text-sm text-purple-600 hover:text-purple-700"
          >
            + Add new
          </button>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose} disabled={isGenerating}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isGenerating}>
            {isGenerating ? "Generating..." : "Add Video"}
          </Button>
        </div>
      </div>
    </div>
  );
}
