"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CAMPAIGNS, addCampaign, DEFAULT_CAMPAIGN } from "@/lib/mock-data";
import type { Campaign } from "@/lib/types";
import { NewCampaignModal } from "@/components/campaigns/new-campaign-modal";

export default function AutoBlogsPage() {
  const [isNewCampaignOpen, setIsNewCampaignOpen] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getAutoBlogStatus = (campaign: Campaign) => {
    if (!campaign.autoBlogEnabled) return "Off";
    return campaign.status === "RUNNING" ? "Running" : campaign.status === "PAUSED" ? "Paused" : "Off";
  };

  const getNextBatch = (campaign: Campaign) => {
    if (!campaign.nextBatchAt) return "—";
    return formatDate(campaign.nextBatchAt);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Campaigns & AutoBlogs</h1>
          <p className="mt-1 text-sm text-gray-600">
            Campaigns define how content is generated and published. Choose manual execution or
            automated scheduling.
          </p>
        </div>
        <Button onClick={() => setIsNewCampaignOpen(true)}>New Campaign</Button>
      </div>

      {CAMPAIGNS.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-lg font-medium text-gray-900">No campaigns found</div>
          <p className="mt-2 text-sm text-gray-600">
            Create a campaign to get started with automated content generation.
          </p>
          <div className="mt-6">
            <Button onClick={() => setIsNewCampaignOpen(true)}>Create Campaign</Button>
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    AutoBlog
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    AutoBlog Status
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Next Batch
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Last Updated On
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {CAMPAIGNS.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{campaign.name}</div>
                      <div className="text-sm text-gray-500">{campaign.autoMode}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded px-2 py-1 text-xs ${
                          campaign.autoBlogEnabled
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {campaign.autoBlogEnabled ? "On" : "Off"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {getAutoBlogStatus(campaign)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {getNextBatch(campaign)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(campaign.updatedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <NewCampaignModal
        open={isNewCampaignOpen}
        onClose={() => setIsNewCampaignOpen(false)}
      />
    </div>
  );
}
