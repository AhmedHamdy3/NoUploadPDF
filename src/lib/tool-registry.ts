import { Combine, Scissors, Files, RotateCw, LayoutGrid, Images, FileImage, ListOrdered, Droplets, Signature, Minimize2, type LucideIcon } from "lucide-react";

export const toolGroups = ["Organize", "Convert", "Edit", "Optimize"] as const;
export type ToolGroup = (typeof toolGroups)[number];

export type ToolDefinition = {
  slug: string;
  name: string;
  description: string;
  icon: LucideIcon;
  group: ToolGroup;
  status: "coming-soon";
};

export const tools: readonly ToolDefinition[] = [
  { slug: "merge", name: "Merge PDF", description: "Bring multiple PDFs together in one file.", icon: Combine, group: "Organize", status: "coming-soon" },
  { slug: "split", name: "Split PDF", description: "Divide a PDF into separate documents.", icon: Scissors, group: "Organize", status: "coming-soon" },
  { slug: "extract-pages", name: "Extract pages", description: "Save just the pages you need.", icon: Files, group: "Organize", status: "coming-soon" },
  { slug: "rotate", name: "Rotate PDF", description: "Turn your pages the right way around.", icon: RotateCw, group: "Organize", status: "coming-soon" },
  { slug: "organize", name: "Reorder & delete pages", description: "Put pages in order and remove the extras.", icon: LayoutGrid, group: "Organize", status: "coming-soon" },
  { slug: "images-to-pdf", name: "Images to PDF", description: "Turn your images into a PDF document.", icon: Images, group: "Convert", status: "coming-soon" },
  { slug: "pdf-to-images", name: "PDF to images", description: "Save PDF pages as individual images.", icon: FileImage, group: "Convert", status: "coming-soon" },
  { slug: "page-numbers", name: "Page numbers", description: "Add page numbers for easy navigation.", icon: ListOrdered, group: "Edit", status: "coming-soon" },
  { slug: "watermark", name: "Watermark PDF", description: "Make your mark with a custom watermark.", icon: Droplets, group: "Edit", status: "coming-soon" },
  { slug: "sign", name: "Sign PDF", description: "Add your signature to a document.", icon: Signature, group: "Edit", status: "coming-soon" },
  { slug: "compress", name: "Compress PDF", description: "Make your PDF smaller and easier to share.", icon: Minimize2, group: "Optimize", status: "coming-soon" },
];
