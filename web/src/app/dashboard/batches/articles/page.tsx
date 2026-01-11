"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ARTICLES, CAMPAIGNS, updateArticle, DEFAULT_CAMPAIGN } from "@/lib/mock-data";
import type { Article, ArticleType, ArticleStatus } from "@/lib/types";
import { WriteArticleModal } from "@/components/articles/write-article-modal";

type TabType = "all" | ArticleStatus;

export default function AllArticlesPage() {
  const [activeTab, setActiveTab] = useState<TabType>("all");
  const [titleFilter, setTitleFilter] = useState("");
  const [campaignFilter, setCampaignFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedArticles, setSelectedArticles] = useState<Set<string>>(new Set());
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  const filteredArticles = useMemo(() => {
    let filtered = [...ARTICLES];

    // Tab filter
    if (activeTab !== "all") {
      filtered = filtered.filter((a) => a.status === activeTab);
    }

    // Title filter
    if (titleFilter) {
      filtered = filtered.filter((a) =>
        a.title.toLowerCase().includes(titleFilter.toLowerCase()),
      );
    }

    // Campaign filter
    if (campaignFilter !== "all") {
      filtered = filtered.filter((a) => a.campaignId === campaignFilter);
    }

    // Type filter
    if (typeFilter !== "all") {
      filtered = filtered.filter((a) => a.type === typeFilter);
    }

    return filtered.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [activeTab, titleFilter, campaignFilter, typeFilter]);

  const handleToggleSelect = (articleId: string) => {
    const newSelected = new Set(selectedArticles);
    if (newSelected.has(articleId)) {
      newSelected.delete(articleId);
    } else {
      newSelected.add(articleId);
    }
    setSelectedArticles(newSelected);
  };

  const handleToggleSelectAll = () => {
    if (selectedArticles.size === filteredArticles.length) {
      setSelectedArticles(new Set());
    } else {
      setSelectedArticles(new Set(filteredArticles.map((a) => a.id)));
    }
  };

  const handleArchive = (articleId: string) => {
    updateArticle(articleId, { status: "ARCHIVED" });
  };

  const handleUnarchive = (articleId: string) => {
    updateArticle(articleId, { status: "GENERATED" });
  };

  const tabs: { key: TabType; label: string }[] = [
    { key: "all", label: "All" },
    { key: "GENERATED", label: "Generated" },
    { key: "EDITED", label: "Edited" },
    { key: "ARCHIVED", label: "Archived" },
  ];

  const articleTypes: ArticleType[] = ["SEO", "NEWS", "YOUTUBE_TO_BLOG", "AMAZON_REVIEW", "AMAZON_ROUNDUP", "REWRITE"];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getCampaignName = (campaignId: string | null) => {
    if (!campaignId) return "No Campaign";
    const campaign = CAMPAIGNS.find((c) => c.id === campaignId);
    return campaign?.name || "Unknown Campaign";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">All Articles</h1>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setIsWriteModalOpen(true)}>
            Write Article
          </Button>
          <Link href="/dashboard/batches/generate">
            <Button>Generate Articles</Button>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`pb-3 text-sm font-medium ${
                activeTab === tab.key
                  ? "border-b-2 border-purple-600 text-purple-600"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by title
            </label>
            <input
              type="text"
              placeholder="Search titles..."
              value={titleFilter}
              onChange={(e) => setTitleFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Campaign</label>
            <select
              value={campaignFilter}
              onChange={(e) => setCampaignFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            >
              <option value="all">All Campaigns</option>
              {CAMPAIGNS.map((campaign) => (
                <option key={campaign.id} value={campaign.id}>
                  {campaign.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            >
              <option value="all">All Types</option>
              {articleTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Articles Table */}
      {filteredArticles.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="text-lg font-medium text-gray-900">No articles found</div>
          <p className="mt-2 text-sm text-gray-600">
            When you create articles, they will show up here.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button onClick={() => setIsWriteModalOpen(true)}>Write Article</Button>
            <Link href="/dashboard/batches/generate">
              <Button variant="outline">Generate Articles</Button>
            </Link>
          </div>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={
                        filteredArticles.length > 0 &&
                        selectedArticles.size === filteredArticles.length
                      }
                      onChange={handleToggleSelectAll}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Title
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Campaign
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">
                    Date
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredArticles.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedArticles.has(article.id)}
                        onChange={() => handleToggleSelect(article.id)}
                        className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/dashboard/batches/editor?articleId=${article.id}`}
                        className="font-medium text-gray-900 hover:text-purple-600"
                      >
                        {article.title}
                      </Link>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs text-gray-500">{article.type}</span>
                        <span
                          className={`rounded px-2 py-0.5 text-xs ${
                            article.status === "PUBLISHED"
                              ? "bg-green-100 text-green-800"
                              : article.status === "ARCHIVED"
                                ? "bg-gray-100 text-gray-800"
                                : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {article.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {getCampaignName(article.campaignId)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(article.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/batches/editor?articleId=${article.id}`}
                          className="text-sm text-purple-600 hover:text-purple-700"
                        >
                          Edit with AI
                        </Link>
                        {article.status === "ARCHIVED" ? (
                          <button
                            onClick={() => handleUnarchive(article.id)}
                            className="text-sm text-gray-600 hover:text-gray-900"
                          >
                            Unarchive
                          </button>
                        ) : (
                          <button
                            onClick={() => handleArchive(article.id)}
                            className="text-sm text-gray-600 hover:text-gray-900"
                          >
                            Archive
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <WriteArticleModal open={isWriteModalOpen} onClose={() => setIsWriteModalOpen(false)} />
    </div>
  );
}
