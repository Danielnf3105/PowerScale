"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getArticle,
  getArticleRevisions,
  addArticleRevision,
  updateArticle,
  getIntegrations,
} from "@/lib/mock-data";
import type { ArticleRevision } from "@/lib/types";

function EditorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const articleId = searchParams.get("articleId");
  const [article, setArticle] = useState(getArticle(articleId || ""));
  const [revisions, setRevisions] = useState<ArticleRevision[]>([]);
  const [currentRevision, setCurrentRevision] = useState<ArticleRevision | null>(null);
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);

  useEffect(() => {
    if (!articleId || !article) {
      router.push("/dashboard/batches/articles");
      return;
    }

    const articleRevisions = getArticleRevisions(articleId);
    setRevisions(articleRevisions);

    if (articleRevisions.length > 0) {
      const current = articleRevisions.find((r) => r.isCurrent) || articleRevisions[0];
      setCurrentRevision(current);
      setContent(current.contentMd);
    } else {
      // Create initial revision from article content
      const initialRevision = addArticleRevision({
        articleId: article.id,
        contentHtml: article.contentHtml,
        contentMd: article.contentMd,
        notes: "Initial revision",
        createdBy: "AI",
        isCurrent: true,
      });
      setCurrentRevision(initialRevision);
      setContent(article.contentMd);
    }
  }, [articleId, article, router]);

  const handleSave = () => {
    if (!article || !currentRevision) return;

    setIsSaving(true);

    // Create new revision
    const newRevision = addArticleRevision({
      articleId: article.id,
      contentHtml: content.replace(/\n/g, "<br />"),
      contentMd: content,
      notes: "Manual edit",
      createdBy: "user-1",
      isCurrent: true,
    });

    // Update article
    updateArticle(article.id, {
      contentHtml: newRevision.contentHtml,
      contentMd: newRevision.contentMd,
      status: "EDITED",
    });

    setIsSaving(false);
    setRevisions(getArticleRevisions(article.id));
    setCurrentRevision(newRevision);
  };

  const handlePublish = async (integrationId: string) => {
    if (!article) return;

    // In a real app, this would publish to the integration
    updateArticle(article.id, {
      status: "PUBLISHED",
      publishedAt: new Date().toISOString(),
    });

    setShowPublishModal(false);
    router.push("/dashboard/batches/articles");
  };

  if (!article) {
    return (
      <div className="p-6">
        <div className="text-lg font-medium text-gray-900">Article not found</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">{article.title}</h1>
          <p className="mt-1 text-sm text-gray-600">
            {article.type} • {article.status}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleSave} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save"}
          </Button>
          <Button onClick={() => setShowPublishModal(true)}>Publish Article</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <Card className="p-6">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full min-h-[600px] resize-none border-0 p-0 text-gray-900 focus:outline-none focus:ring-0"
              placeholder="Start writing..."
            />
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900 mb-3">Revisions</div>
            <div className="space-y-2">
              {revisions.map((rev) => (
                <button
                  key={rev.id}
                  onClick={() => {
                    setCurrentRevision(rev);
                    setContent(rev.contentMd);
                  }}
                  className={`w-full text-left rounded-lg p-2 text-sm ${
                    rev.isCurrent
                      ? "bg-purple-50 text-purple-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <div className="font-medium">
                    {rev.createdBy === "AI" ? "AI" : "Manual"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(rev.createdAt).toLocaleDateString()}
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4">
            <div className="text-sm font-semibold text-gray-900 mb-3">AI Actions</div>
            <div className="space-y-2 text-sm text-gray-600">
              <div>Select text and use actions:</div>
              <div className="space-y-1 text-xs">
                <div>• Rewrite</div>
                <div>• Make Longer</div>
                <div>• Make Shorter</div>
                <div>• Convert to List</div>
                <div>• Add Keyword</div>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                (Full AI editing features coming soon)
              </p>
            </div>
          </Card>
        </div>
      </div>

      {showPublishModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setShowPublishModal(false)}
        >
          <div
            className="w-full max-w-md rounded-lg bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-900">Choose Publishing Integration</h2>
            </div>
            <div className="p-6 space-y-3">
              {getIntegrations("default-workspace").length === 0 ? (
                <div className="text-sm text-gray-600">
                  No integrations configured.{" "}
                  <a
                    href="/dashboard/automation/integrations"
                    className="text-purple-600 hover:text-purple-700"
                  >
                    Add an integration
                  </a>
                </div>
              ) : (
                getIntegrations("default-workspace").map((integration) => (
                  <button
                    key={integration.id}
                    onClick={() => handlePublish(integration.id)}
                    className="w-full rounded-lg border border-gray-200 p-3 text-left hover:bg-gray-50"
                  >
                    <div className="font-medium text-gray-900">{integration.name}</div>
                    <div className="text-sm text-gray-600">{integration.type}</div>
                  </button>
                ))
              )}
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
              <Button variant="outline" onClick={() => setShowPublishModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
      <EditorContent />
    </Suspense>
  );
}
