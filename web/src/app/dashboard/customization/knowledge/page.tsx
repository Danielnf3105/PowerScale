"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getKnowledgeBases,
  addKnowledgeBase,
  getKnowledgeAssets,
  DEFAULT_WORKSPACE,
} from "@/lib/mock-data";
import { NewKnowledgeBaseModal } from "@/components/knowledge/new-knowledge-base-modal";
import { AddAssetModal } from "@/components/knowledge/add-asset-modal";

export default function KnowledgeBasePage() {
  const [isNewKBOpen, setIsNewKBOpen] = useState(false);
  const [isAddAssetOpen, setIsAddAssetOpen] = useState(false);
  const [selectedKB, setSelectedKB] = useState<string | null>(null);
  const knowledgeBases = getKnowledgeBases(DEFAULT_WORKSPACE.id);
  const assets = selectedKB ? getKnowledgeAssets(selectedKB) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Knowledge Base</h1>
          <p className="mt-1 text-sm text-gray-600">
            Store brand context to make generated content more accurate and "on-brand".
          </p>
        </div>
        <Button onClick={() => setIsNewKBOpen(true)}>New Knowledge Base</Button>
      </div>

      {knowledgeBases.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-lg font-medium text-gray-900">No knowledge bases found</div>
          <p className="mt-2 text-sm text-gray-600">
            Create a knowledge base to provide context for AI-generated content.
          </p>
          <div className="mt-6">
            <Button onClick={() => setIsNewKBOpen(true)}>Create Knowledge Base</Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Card className="p-4">
              <div className="text-sm font-semibold text-gray-900 mb-3">Knowledge Bases</div>
              <div className="space-y-2">
                {knowledgeBases.map((kb) => (
                  <button
                    key={kb.id}
                    onClick={() => setSelectedKB(kb.id)}
                    className={`w-full text-left rounded-lg p-3 text-sm ${
                      selectedKB === kb.id
                        ? "bg-purple-50 text-purple-700 font-medium"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {kb.name}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          <div className="lg:col-span-2">
            {selectedKB ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {knowledgeBases.find((kb) => kb.id === selectedKB)?.name}
                  </h2>
                  <Button onClick={() => setIsAddAssetOpen(true)}>Add Asset</Button>
                </div>

                {assets.length === 0 ? (
                  <Card className="p-12 text-center">
                    <div className="text-lg font-medium text-gray-900">No assets found</div>
                    <p className="mt-2 text-sm text-gray-600">
                      Add assets to provide context for content generation.
                    </p>
                    <div className="mt-6">
                      <Button onClick={() => setIsAddAssetOpen(true)}>Add Asset</Button>
                    </div>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {assets.map((asset) => (
                      <Card key={asset.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{asset.type}</div>
                            <div className="mt-1 text-sm text-gray-600">{asset.source}</div>
                            <div className="mt-2 flex items-center gap-2">
                              <span
                                className={`rounded px-2 py-1 text-xs ${
                                  asset.status === "READY"
                                    ? "bg-green-100 text-green-800"
                                    : asset.status === "PROCESSING"
                                      ? "bg-blue-100 text-blue-800"
                                      : "bg-red-100 text-red-800"
                                }`}
                              >
                                {asset.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="text-sm text-gray-600">
                  Select a knowledge base to view its assets
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      <NewKnowledgeBaseModal
        open={isNewKBOpen}
        onClose={() => setIsNewKBOpen(false)}
      />
      <AddAssetModal
        open={isAddAssetOpen}
        onClose={() => setIsAddAssetOpen(false)}
        knowledgeBaseId={selectedKB || ""}
      />
    </div>
  );
}
