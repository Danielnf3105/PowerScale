"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { addCampaign, DEFAULT_WORKSPACE } from "@/lib/mock-data";
import type { Campaign } from "@/lib/types";

interface NewCampaignModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewCampaignModal({ open, onClose }: NewCampaignModalProps) {
  const [name, setName] = useState("");
  const [autoBlogEnabled, setAutoBlogEnabled] = useState(false);
  const [autoMode, setAutoMode] = useState<Campaign["autoMode"]>("PLANNED_AUTOMATION");

  if (!open) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Please enter a campaign name");
      return;
    }

    addCampaign({
      workspaceId: DEFAULT_WORKSPACE.id,
      name: name.trim(),
      autoBlogEnabled,
      autoMode,
      status: autoBlogEnabled ? "OFF" : "OFF",
      nextBatchAt: null,
    });

    setName("");
    setAutoBlogEnabled(false);
    setAutoMode("PLANNED_AUTOMATION");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">New Campaign</h2>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Campaign Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter campaign name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="enable-autoblog"
              checked={autoBlogEnabled}
              onChange={(e) => setAutoBlogEnabled(e.target.checked)}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <label htmlFor="enable-autoblog" className="text-sm font-medium text-gray-700">
              Enable AutoBlog
            </label>
          </div>

          {autoBlogEnabled && (
            <Card className="p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Automation Mode
              </label>
              <div className="space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="autoMode"
                    value="FULL_AUTOMATION"
                    checked={autoMode === "FULL_AUTOMATION"}
                    onChange={(e) => setAutoMode(e.target.value as Campaign["autoMode"])}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Full Automation</div>
                    <div className="text-sm text-gray-600">
                      System generates and publishes automatically on schedule.
                    </div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="autoMode"
                    value="PLANNED_AUTOMATION"
                    checked={autoMode === "PLANNED_AUTOMATION"}
                    onChange={(e) => setAutoMode(e.target.value as Campaign["autoMode"])}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Planned Automation</div>
                    <div className="text-sm text-gray-600">
                      Pre-define keywords and titles. System generates and publishes per schedule.
                    </div>
                  </div>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="radio"
                    name="autoMode"
                    value="AUTOMATION_WITH_REVIEW"
                    checked={autoMode === "AUTOMATION_WITH_REVIEW"}
                    onChange={(e) => setAutoMode(e.target.value as Campaign["autoMode"])}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium text-gray-900">Automation with Review</div>
                    <div className="text-sm text-gray-600">
                      Articles remain in DRAFT until you review and publish manually.
                    </div>
                  </div>
                </label>
              </div>
            </Card>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Campaign</Button>
        </div>
      </div>
    </div>
  );
}
