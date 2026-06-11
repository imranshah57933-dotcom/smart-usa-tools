import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/response";
import { TOOLS_CONTENT, GUIDES_CONTENT, getToolBySlug } from "../data/toolsContent";

export const contentController = {
  listTools: (_req: Request, res: Response) => {
    sendSuccess(res, { tools: TOOLS_CONTENT }, "Tools retrieved successfully");
  },

  getTool: (req: Request, res: Response) => {
    const slug = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
    const tool = getToolBySlug(slug);
    if (!tool) {
      sendError(res, "Tool not found", [], 404);
      return;
    }
    const relatedTools = (tool.relatedTools ?? [])
      .map((slug) => getToolBySlug(slug))
      .filter(Boolean);
    sendSuccess(res, { tool, relatedTools }, "Tool retrieved successfully");
  },

  listGuides: (_req: Request, res: Response) => {
    sendSuccess(res, { guides: GUIDES_CONTENT }, "Guides retrieved successfully");
  },
};
