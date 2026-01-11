"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEOKeywordsModal } from "@/components/articles/seo-keywords-modal";
import { NewsArticleModal } from "@/components/articles/news-article-modal";
import { YouTubeToBlogModal } from "@/components/articles/youtube-to-blog-modal";
import { DEFAULT_CAMPAIGN } from "@/lib/mock-data";

export default function GenerateArticlesPage() {
  const [seoModalOpen, setSeoModalOpen] = useState(false);
  const [newsModalOpen, setNewsModalOpen] = useState(false);
  const [youtubeModalOpen, setYoutubeModalOpen] = useState(false);

  const contentTypes = [
    {
      id: "seo",
      title: "SEO Article",
      description: "Generate SEO-optimized articles from keywords",
      onClick: () => setSeoModalOpen(true),
      implemented: true,
    },
    {
      id: "news",
      title: "AI News Article",
      description: "Create articles from news stories",
      onClick: () => setNewsModalOpen(true),
      implemented: true,
    },
    {
      id: "youtube",
      title: "YouTube to Blog Post",
      description: "Convert YouTube videos to blog posts",
      onClick: () => setYoutubeModalOpen(true),
      implemented: true,
    },
    {
      id: "amazon-review",
      title: "Amazon Single Product Review",
      description: "Generate product review articles",
      onClick: () => {},
      implemented: false,
    },
    {
      id: "amazon-roundup",
      title: "Amazon Product Roundup",
      description: "Create product roundup articles",
      onClick: () => {},
      implemented: false,
    },
    {
      id: "rewrite",
      title: "Rewrite Blog Post",
      description: "Rewrite existing blog posts",
      onClick: () => {},
      implemented: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Generate Articles</h1>
        <p className="mt-1 text-sm text-gray-600">
          Fill the information below to start generating articles for your business.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Articles will be stored in your <strong>{DEFAULT_CAMPAIGN.name}</strong>.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://training.arvow.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-purple-600 hover:text-purple-700"
        >
          Watch Video Tutorial
        </a>
        <span className="text-gray-300">|</span>
        <Link href="/dashboard/batches/articles" className="text-sm text-purple-600 hover:text-purple-700">
          See All Articles
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {contentTypes.map((type) => (
          <div
            key={type.id}
            onClick={type.onClick}
            className={`
              cursor-pointer transition-all
              ${type.implemented ? "hover:shadow-md" : "opacity-60"}
            `}
          >
            <Card
              className={`
                p-5
                ${type.implemented ? "hover:border-purple-300" : ""}
              `}
            >
              <div className="text-lg font-semibold text-gray-900">{type.title}</div>
              <p className="mt-2 text-sm text-gray-600">{type.description}</p>
              {!type.implemented && (
                <div className="mt-3 text-xs text-gray-500">Coming soon</div>
              )}
            </Card>
          </div>
        ))}
      </div>

      <SEOKeywordsModal open={seoModalOpen} onClose={() => setSeoModalOpen(false)} />
      <NewsArticleModal open={newsModalOpen} onClose={() => setNewsModalOpen(false)} />
      <YouTubeToBlogModal open={youtubeModalOpen} onClose={() => setYoutubeModalOpen(false)} />
    </div>
  );
}
