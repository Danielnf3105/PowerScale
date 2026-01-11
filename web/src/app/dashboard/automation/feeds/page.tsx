"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getFeeds, DEFAULT_WORKSPACE } from "@/lib/mock-data";
import { NewFeedModal } from "@/components/feeds/new-feed-modal";

export default function FeedsPage() {
  const [isNewFeedOpen, setIsNewFeedOpen] = useState(false);
  const feeds = getFeeds(DEFAULT_WORKSPACE.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Feeds</h1>
        <p className="mt-1 text-sm text-gray-600">
          Define sources the AI uses to generate content. Follow these steps:
        </p>
        <ol className="mt-3 ml-6 list-decimal space-y-1 text-sm text-gray-600">
          <li>Select a feed type (RSS, Keywords, YouTube, News events, etc.)</li>
          <li>Customize the feed (source URLs, filters, country/language, frequency)</li>
          <li>Generate content based on feed(s) data (manual generation or used by automations)</li>
        </ol>
      </div>

      <div className="flex justify-end">
        <Button onClick={() => setIsNewFeedOpen(true)}>New Feed</Button>
      </div>

      {feeds.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-lg font-medium text-gray-900">No feeds found</div>
          <p className="mt-2 text-sm text-gray-600">
            Create a feed to start generating content from external sources.
          </p>
          <div className="mt-6">
            <Button onClick={() => setIsNewFeedOpen(true)}>Create Feed</Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {feeds.map((feed) => (
            <Card key={feed.id} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{feed.name}</div>
                  <div className="mt-1 text-sm text-gray-600">{feed.type}</div>
                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={`rounded px-2 py-1 text-xs ${
                        feed.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {feed.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Preview
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <NewFeedModal open={isNewFeedOpen} onClose={() => setIsNewFeedOpen(false)} />
    </div>
  );
}
