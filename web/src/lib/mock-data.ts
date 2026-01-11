import type {
  Workspace,
  Campaign,
  Article,
  ArticleRevision,
  Integration,
  Feed,
  KnowledgeBase,
  KnowledgeAsset,
  CustomImage,
  Folder,
  NewsStory,
} from "./types";

// Mock workspace (single workspace for MVP)
export const DEFAULT_WORKSPACE: Workspace = {
  id: "default-workspace",
  name: "Default Workspace",
  ownerUserId: "user-1",
  createdAt: new Date().toISOString(),
};

// Mock campaigns
export const DEFAULT_CAMPAIGN: Campaign = {
  id: "default-campaign",
  workspaceId: DEFAULT_WORKSPACE.id,
  name: "Default Campaign",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  autoBlogEnabled: false,
  autoMode: "PLANNED_AUTOMATION",
  status: "OFF",
  nextBatchAt: null,
};

export let CAMPAIGNS: Campaign[] = [DEFAULT_CAMPAIGN];

export function getCampaign(id: string): Campaign | undefined {
  return CAMPAIGNS.find((c) => c.id === id);
}

export function addCampaign(campaign: Omit<Campaign, "id" | "createdAt" | "updatedAt">): Campaign {
  const newCampaign: Campaign = {
    ...campaign,
    id: `campaign-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  CAMPAIGNS.push(newCampaign);
  return newCampaign;
}

// Mock articles
export let ARTICLES: Article[] = [];

export function getArticle(id: string): Article | undefined {
  return ARTICLES.find((a) => id === a.id);
}

export function addArticle(
  article: Omit<Article, "id" | "createdAt" | "updatedAt" | "publishedAt">,
): Article {
  const newArticle: Article = {
    ...article,
    id: `article-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    publishedAt: null,
  };
  ARTICLES.push(newArticle);
  return newArticle;
}

export function updateArticle(id: string, updates: Partial<Article>): Article | undefined {
  const index = ARTICLES.findIndex((a) => a.id === id);
  if (index === -1) return undefined;
  ARTICLES[index] = {
    ...ARTICLES[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return ARTICLES[index];
}

// Mock article revisions
export let ARTICLE_REVISIONS: ArticleRevision[] = [];

export function getArticleRevisions(articleId: string): ArticleRevision[] {
  return ARTICLE_REVISIONS.filter((r) => r.articleId === articleId).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function addArticleRevision(
  revision: Omit<ArticleRevision, "id" | "createdAt" | "updatedAt">,
): ArticleRevision {
  // Mark all previous revisions as not current
  ARTICLE_REVISIONS = ARTICLE_REVISIONS.map((r) =>
    r.articleId === revision.articleId ? { ...r, isCurrent: false } : r,
  );

  const newRevision: ArticleRevision = {
    ...revision,
    id: `revision-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isCurrent: true,
  };
  ARTICLE_REVISIONS.push(newRevision);
  return newRevision;
}

// Mock integrations
export let INTEGRATIONS: Integration[] = [];

export function getIntegrations(workspaceId: string): Integration[] {
  return INTEGRATIONS.filter((i) => i.workspaceId === workspaceId);
}

export function addIntegration(
  integration: Omit<Integration, "id" | "createdAt" | "updatedAt">,
): Integration {
  const newIntegration: Integration = {
    ...integration,
    id: `integration-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  INTEGRATIONS.push(newIntegration);
  return newIntegration;
}

// Mock feeds
export let FEEDS: Feed[] = [];

export function getFeeds(workspaceId: string): Feed[] {
  return FEEDS.filter((f) => f.workspaceId === workspaceId);
}

export function addFeed(feed: Omit<Feed, "id" | "createdAt" | "updatedAt">): Feed {
  const newFeed: Feed = {
    ...feed,
    id: `feed-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  FEEDS.push(newFeed);
  return newFeed;
}

// Mock knowledge bases
export let KNOWLEDGE_BASES: KnowledgeBase[] = [];

export function getKnowledgeBases(workspaceId: string): KnowledgeBase[] {
  return KNOWLEDGE_BASES.filter((kb) => kb.workspaceId === workspaceId);
}

export function addKnowledgeBase(
  kb: Omit<KnowledgeBase, "id" | "createdAt" | "updatedAt">,
): KnowledgeBase {
  const newKB: KnowledgeBase = {
    ...kb,
    id: `kb-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  KNOWLEDGE_BASES.push(newKB);
  return newKB;
}

// Mock knowledge assets
export let KNOWLEDGE_ASSETS: KnowledgeAsset[] = [];

export function getKnowledgeAssets(knowledgeBaseId: string): KnowledgeAsset[] {
  return KNOWLEDGE_ASSETS.filter((a) => a.knowledgeBaseId === knowledgeBaseId);
}

export function addKnowledgeAsset(asset: Omit<KnowledgeAsset, "id">): KnowledgeAsset {
  const newAsset: KnowledgeAsset = {
    ...asset,
    id: `asset-${Date.now()}`,
  };
  KNOWLEDGE_ASSETS.push(newAsset);
  return newAsset;
}

// Mock custom images
export let CUSTOM_IMAGES: CustomImage[] = [];

export function getCustomImages(workspaceId: string): CustomImage[] {
  return CUSTOM_IMAGES.filter((img) => img.workspaceId === workspaceId);
}

export function addCustomImage(
  image: Omit<CustomImage, "id" | "createdAt">,
): CustomImage {
  const newImage: CustomImage = {
    ...image,
    id: `img-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  CUSTOM_IMAGES.push(newImage);
  return newImage;
}

// Mock folders
export let FOLDERS: Folder[] = [];

export function getFolders(workspaceId: string): Folder[] {
  return FOLDERS.filter((f) => f.workspaceId === workspaceId);
}

export function addFolder(folder: Omit<Folder, "id" | "createdAt">): Folder {
  const newFolder: Folder = {
    ...folder,
    id: `folder-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  FOLDERS.push(newFolder);
  return newFolder;
}

// Mock news stories (for search)
export const MOCK_NEWS_STORIES: NewsStory[] = [];
