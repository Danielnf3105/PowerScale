"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DEFAULT_CAMPAIGN } from "@/lib/mock-data";
import { useRouter } from "next/navigation";

interface NewsArticleModalProps {
  open: boolean;
  onClose: () => void;
}

interface NewsStoryPreview {
  url: string;
  title: string;
  snippet: string;
  sourceName: string;
  publishedAt: string;
}

export function NewsArticleModal({ open, onClose }: NewsArticleModalProps) {
  const [query, setQuery] = useState("");
  const [stories, setStories] = useState<NewsStoryPreview[]>([]);
  const [selectedStories, setSelectedStories] = useState<Set<string>>(new Set());
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [targetCountry, setTargetCountry] = useState("United States");
  const [timeRange, setTimeRange] = useState("Past week");
  const [includeWebsites, setIncludeWebsites] = useState<string[]>([]);
  const [excludeWebsites, setExcludeWebsites] = useState<string[]>([]);
  const router = useRouter();

  if (!open) return null;

  const handleSearch = async () => {
    if (!query.trim()) return;
    setIsSearching(true);

    try {
      const response = await fetch("/api/generate/news/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query.trim(),
          targetCountry,
          timeRange: timeRange.toLowerCase(),
          includeWebsites: includeWebsites.length > 0 ? includeWebsites : undefined,
          excludeWebsites: excludeWebsites.length > 0 ? excludeWebsites : undefined,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to search news");
      }

      const result = await response.json();
      setStories(result.stories);
      setSelectedStories(new Set()); // Clear previous selections
    } catch (error: any) {
      alert(`Error searching news: ${error.message}`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleToggleStory = (url: string) => {
    const newSelected = new Set(selectedStories);
    if (newSelected.has(url)) {
      newSelected.delete(url);
    } else {
      newSelected.add(url);
    }
    setSelectedStories(newSelected);
  };

  const handleGenerate = async () => {
    if (selectedStories.size === 0) {
      alert("Please select at least one story");
      return;
    }

    setIsGenerating(true);

    try {
      const selectedStoriesData = stories.filter((s) => selectedStories.has(s.url));

      const response = await fetch("/api/generate/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          campaignId: DEFAULT_CAMPAIGN.id,
          selectedStories: selectedStoriesData,
          options: {
            language: "en",
            region: targetCountry,
            includeFaq: true,
            linkIntensity: "medium",
          },
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to create batch");
      }

      const result = await response.json();
      onClose();
      router.push(`/dashboard/batches/articles?batchId=${result.batchId}`);
    } catch (error: any) {
      alert(`Error: ${error.message}`);
      setIsGenerating(false);
    }
  };

  const handleAddWebsite = (list: "include" | "exclude") => {
    const url = prompt("Enter website domain (e.g., example.com or *.example.com)");
    if (url) {
      if (list === "include") {
        setIncludeWebsites([...includeWebsites, url]);
      } else {
        setExcludeWebsites([...excludeWebsites, url]);
      }
    }
  };

  const handleRemoveWebsite = (list: "include" | "exclude", index: number) => {
    if (list === "include") {
      setIncludeWebsites(includeWebsites.filter((_, i) => i !== index));
    } else {
      setExcludeWebsites(excludeWebsites.filter((_, i) => i !== index));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Add News Article</h2>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search for news stories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
            <Button onClick={handleSearch} disabled={isSearching}>
              {isSearching ? "Searching..." : "Search Stories"}
            </Button>
          </div>

          <p className="text-sm text-gray-600">
            Broad topics yield diverse results; specific topics yield focused results.
          </p>

          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-sm text-purple-600 hover:text-purple-700"
          >
            {showAdvanced ? "Hide" : "Show"} advanced options
          </button>

          {showAdvanced && (
            <Card className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Target Country
                </label>
                <select
                  value={targetCountry}
                  onChange={(e) => setTargetCountry(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                  <option>Australia</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Time Range
                </label>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
                >
                  <option>Past 24 hours</option>
                  <option>Past week</option>
                  <option>Past month</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exclude Websites
                </label>
                <div className="space-y-2">
                  {excludeWebsites.map((site, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-sm text-gray-700 flex-1">{site}</span>
                      <button
                        onClick={() => handleRemoveWebsite("exclude", index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => handleAddWebsite("exclude")}
                    className="text-sm text-purple-600 hover:text-purple-700"
                  >
                    + Add Website
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Include Websites
                </label>
                <div className="space-y-2">
                  {includeWebsites.map((site, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <span className="text-sm text-gray-700 flex-1">{site}</span>
                      <button
                        onClick={() => handleRemoveWebsite("include", index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => handleAddWebsite("include")}
                    className="text-sm text-purple-600 hover:text-purple-700"
                  >
                    + Add Website
                  </button>
                </div>
              </div>
            </Card>
          )}

          {stories.length > 0 && (
            <div className="space-y-3">
              <div className="text-sm font-medium text-gray-900">
                Selected Stories ({selectedStories.size})
              </div>
              <p className="text-sm text-gray-600">
                Each story will be used to generate a different article.
              </p>
              <div className="space-y-2">
                {stories.map((story) => (
                  <div
                    key={story.url}
                    onClick={() => handleToggleStory(story.url)}
                    className="cursor-pointer"
                  >
                    <Card
                      className={`p-4 ${
                        selectedStories.has(story.url)
                          ? "border-purple-500 bg-purple-50"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={selectedStories.has(story.url)}
                          onChange={() => handleToggleStory(story.url)}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{story.title}</div>
                          <div className="mt-1 text-sm text-gray-600">
                            {story.sourceName} •{" "}
                            {new Date(story.publishedAt).toLocaleDateString()}
                          </div>
                          <div className="mt-1 text-sm text-gray-500">{story.snippet}</div>
                          <a
                            href={story.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="mt-2 inline-block text-sm text-purple-600 hover:text-purple-700"
                          >
                            View source
                          </a>
                        </div>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose} disabled={isGenerating}>
            Cancel
          </Button>
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || selectedStories.size === 0}
          >
            {isGenerating ? "Generating..." : "Add Articles"}
          </Button>
        </div>
      </div>
    </div>
  );
}
