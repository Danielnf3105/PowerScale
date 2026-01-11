"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

interface NewOptimizerModalProps {
  open: boolean;
  onClose: () => void;
}

export function NewOptimizerModal({ open, onClose }: NewOptimizerModalProps) {
  const [domain, setDomain] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    if (!domain.trim()) {
      alert("Please enter a domain");
      return;
    }

    // In a real app, this would create the optimizer
    alert("Optimizer creation coming soon");
    setDomain("");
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
          <h2 className="text-lg font-semibold text-gray-900">Create Optimizer</h2>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Website Domain <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="example.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>

          <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-800">
            Additional options (crawl scope, sitemap URL, verification method, frequency) will be
            available after creation.
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Create Optimizer</Button>
        </div>
      </div>
    </div>
  );
}
