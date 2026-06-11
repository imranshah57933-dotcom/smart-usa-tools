export interface ToolContent {
  title: string;
  slug: string;
  category: string;
  description: string;
  route: string;
  status: "active";
  relatedTools?: string[];
}

export interface GuideContent {
  title: string;
  slug: string;
  description: string;
  route: string;
  status: "active";
}
