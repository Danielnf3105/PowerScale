"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { addIntegration, getIntegrations, DEFAULT_WORKSPACE } from "@/lib/mock-data";
import type { IntegrationType } from "@/lib/types";
import { NewIntegrationModal } from "@/components/integrations/new-integration-modal";

const integrationTypes: { value: IntegrationType; label: string }[] = [
  { value: "WORDPRESS", label: "WordPress" },
  { value: "WEBFLOW", label: "Webflow" },
  { value: "SHOPIFY", label: "Shopify" },
  { value: "WIX", label: "Wix" },
  { value: "SQUARESPACE", label: "Squarespace" },
  { value: "BLOGGER", label: "Blogger" },
  { value: "GHOST", label: "Ghost" },
  { value: "FRAMER", label: "Framer" },
  { value: "DUDA", label: "Duda" },
  { value: "DROPINBLOG", label: "DropinBlog" },
  { value: "WEBHOOKS", label: "Webhooks" },
  { value: "ZAPIER", label: "Zapier" },
  { value: "GOOGLE_BUSINESS_PROFILE", label: "Google Business Profile" },
];

export default function IntegrationsPage() {
  const [isNewIntegrationOpen, setIsNewIntegrationOpen] = useState(false);
  const integrations = getIntegrations(DEFAULT_WORKSPACE.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Integrations</h1>
          <p className="mt-1 text-sm text-gray-600">
            Connect websites and platforms where articles can be published.
          </p>
        </div>
        <Button onClick={() => setIsNewIntegrationOpen(true)}>Add Integration</Button>
      </div>

      {integrations.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-lg font-medium text-gray-900">No integrations found</div>
          <p className="mt-2 text-sm text-gray-600">
            Add an integration to start publishing articles automatically.
          </p>
          <div className="mt-6">
            <Button onClick={() => setIsNewIntegrationOpen(true)}>Add Integration</Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <Card key={integration.id} className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">{integration.name}</div>
                  <div className="mt-1 text-sm text-gray-600">
                    {integrationTypes.find((t) => t.value === integration.type)?.label ||
                      integration.type}
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span
                      className={`rounded px-2 py-1 text-xs ${
                        integration.isActive
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {integration.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Test Connection
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <NewIntegrationModal
        open={isNewIntegrationOpen}
        onClose={() => setIsNewIntegrationOpen(false)}
      />
    </div>
  );
}
