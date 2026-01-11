// Core data models for Arvow

export type Workspace = {
  id: string;
  name: string;
  ownerUserId: string;
  createdAt: string;
};

export type Campaign = {
  id: string;
  workspaceId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  autoBlogEnabled: boolean;
  autoMode: "FULL_AUTOMATION" | "PLANNED_AUTOMATION" | "AUTOMATION_WITH_REVIEW";
  status: "OFF" | "RUNNING" | "PAUSED";
  nextBatchAt: string | null;
};

export type IntegrationType =
  | "WORDPRESS"
  | "WEBFLOW"
  | "SHOPIFY"
  | "WIX"
  | "SQUARESPACE"
  | "BLOGGER"
  | "GHOST"
  | "FRAMER"
  | "DUDA"
  | "DROPINBLOG"
  | "WEBHOOKS"
  | "ZAPIER"
  | "GOOGLE_BUSINESS_PROFILE";

export type Integration = {
  id: string;
  workspaceId: string;
  type: IntegrationType;
  name: string;
  configJson: string; // encrypted
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type FeedType =
  | "RSS"
  | "KEYWORDS"
  | "YOUTUBE_CHANNEL"
  | "YOUTUBE_VIDEO_LIST"
  | "NEWS_QUERY"
  | "OTHER";

export type Feed = {
  id: string;
  workspaceId: string;
  type: FeedType;
  name: string;
  configJson: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
};

export type KnowledgeBase = {
  id: string;
  workspaceId: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};

export type KnowledgeAssetType = "WEBSITE" | "PDF" | "PLAIN_TEXT" | "YOUTUBE_CHANNEL";

export type KnowledgeAsset = {
  id: string;
  knowledgeBaseId: string;
  type: KnowledgeAssetType;
  source: string; // url or filename or raw text reference
  metadataJson: string; // crawl settings, notes, etc.
  status: "PROCESSING" | "READY" | "FAILED";
};

export type CustomImage = {
  id: string;
  workspaceId: string;
  url: string;
  filename: string;
  createdAt: string;
  tags: string[];
  folderId: string | null;
};

export type Folder = {
  id: string;
  workspaceId: string;
  name: string;
  createdAt: string;
};

export type ArticleType =
  | "SEO"
  | "NEWS"
  | "YOUTUBE_TO_BLOG"
  | "AMAZON_REVIEW"
  | "AMAZON_ROUNDUP"
  | "REWRITE";

export type ArticleStatus = "GENERATED" | "EDITED" | "ARCHIVED" | "DRAFT" | "PUBLISHED";

export type Article = {
  id: string;
  workspaceId: string;
  campaignId: string | null;
  type: ArticleType;
  status: ArticleStatus;
  title: string;
  primaryKeyword: string | null;
  contentHtml: string;
  contentMd: string;
  featuredImage: string | null;
  sourceMetaJson: string; // keywords list, news story urls, youtube urls, etc.
  knowledgeBaseIdUsed: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type ArticleRevision = {
  id: string;
  articleId: string;
  createdAt: string;
  updatedAt: string;
  contentHtml: string;
  contentMd: string;
  notes: string;
  createdBy: string; // userId or "AI"
  isCurrent: boolean;
};

export type NewsStory = {
  id: string;
  query: string;
  url: string;
  title: string;
  snippet: string;
  sourceName: string;
  publishedAt: string;
  metadataJson: string;
};

export type AutomationRun = {
  id: string;
  campaignId: string;
  startedAt: string;
  finishedAt: string | null;
  status: "RUNNING" | "COMPLETED" | "FAILED";
  generatedArticleIds: string[];
};
