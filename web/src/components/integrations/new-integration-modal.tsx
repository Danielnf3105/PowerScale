"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { addIntegration, DEFAULT_WORKSPACE } from "@/lib/mock-data";
import type { IntegrationType } from "@/lib/types";

interface NewIntegrationModalProps {
  open: boolean;
  onClose: () => void;
}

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

export function NewIntegrationModal({ open, onClose }: NewIntegrationModalProps) {
  const [type, setType] = useState<IntegrationType>("WORDPRESS");
  const [name, setName] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Please enter an integration name");
      return;
    }

    addIntegration({
      workspaceId: DEFAULT_WORKSPACE.id,
      type,
      name: name.trim(),
      configJson: JSON.stringify({}),
      isActive: true,
    });

    setName("");
    setType("WORDPRESS");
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
          <h2 className="text-lg font-semibold text-gray-900">Add Integration</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Integration Type <span className="text-red-500">*</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as IntegrationType)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            >
              {integrationTypes.map((t) => (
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
              placeholder="Enter integration name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800">
            In a production app, this would include authentication and configuration steps specific
            to each integration type.
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Integration</Button>
        </div>
      </div>
    </div>
  );
}
