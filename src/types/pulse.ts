export type ActiveView = "portal" | "article" | "studio";

export type TopicFilter =
  | "All"
  | "Heart"
  | "Mental Health"
  | "Nutrition"
  | "Research"
  | "Policy";

export interface PulseArticleSection {
  subheading?: string;
  paragraphs: string[];
}

export interface PulseArticle {
  id: string;
  breadcrumbCategory: string;
  topic: Exclude<TopicFilter, "All">;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  author: {
    name: string;
    credentials: string;
    role: string;
    bio: string;
  };
  reviewer: {
    name: string;
    credentials: string;
    specialty: string;
    hospital: string;
  };
  publishedDate: string;
  readTime: string;
  journalSource: string;
  sampleBadge?: string;
  takeaways: string[];
  pullQuote: {
    quote: string;
    attribution: string;
  };
  sections: PulseArticleSection[];
  references: string[];
  placement: "hero" | "latest" | "research";
}

export interface ResearchDigestItem {
  id: string;
  articleId: string;
  journalMeta: string;
  title: string;
  summary: string;
}

export interface HourlyUpdate {
  id: string;
  timeAgo: string;
  tag: string;
  headline: string;
  articleId: string;
}

export interface AdvisorDoctor {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  hospital: string;
  focus: string;
  image: string;
}

export type ReviewStatus = "In review" | "Approved" | "Draft";
export type ArticleTableStatus = "Live" | "Scheduled" | "In review" | "Draft";

export interface StudioReviewItem {
  id: string;
  title: string;
  author: string;
  category: string;
  submittedAt: string;
  status: ReviewStatus;
  articleId?: string;
}

export interface StudioArticleRow {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  status: ArticleTableStatus;
  views: string;
  updatedAt: string;
  articleId?: string;
}

export type TrafficRange = "7D" | "30D" | "90D";

export interface TrafficDataset {
  todayLabel: string;
  labels: string[];
  primaryPoints: number[];
  secondaryPoints: number[];
  primaryLegend: string;
  secondaryLegend: string;
}
