import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";

export const openViews = ["write", "split", "preview"] as const;
export type OpenView = (typeof openViews)[number];

const openView = z.enum(openViews).default("split");

/** The view a new tab opens in on desktop and web. Each device keeps its own choice. */
export const viewSettings = defineSettings({
  id: "default-views",
  scope: "device",
  version: 1,
  schema: z.object({
    /** Markdown files opened from the file tree or a link. */
    existingFile: openView,
    /** Drafts started from the new-tab (+) menu. */
    newFile: openView,
  }),
});
