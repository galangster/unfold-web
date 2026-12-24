// Page words live in this folder as data, so a redesign can change how pages
// look without touching what they say. Text may contain [label](/path) links.
export type Block =
  | string
  | { list: string[] }
  | { steps: Array<{ name: string; text: string }> }
  | { quote: string; reference: string }
  | { table: { caption: string; columns: string[]; rows: string[][] } };

export type Section = { id: string; heading: string; blocks: Block[] };

export type Article = {
  path: string;
  // Short name for breadcrumbs and link lists.
  name: string;
  title: string;
  description: string;
  heading: string;
  // The direct answer, shown first.
  summary: string;
  published: string;
  updated: string;
  sections: Section[];
  faqs: Array<{ question: string; answer: string }>;
  related: string[];
};
