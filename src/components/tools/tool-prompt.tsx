/**
 * The "try the tool" card for a page: looks up the tool the page suggests
 * and the example result it previews, and hands them to the client card.
 */
import { TOOLS } from "@/content/tools";
import { TOOL_PROMPTS, type ToolPromptPage } from "@/lib/ui/tool-prompt";
import { toolPreview } from "@/components/home/tool-previews";
import { ScrollPromptCard } from "./scroll-prompt-card";

export function ToolPrompt({ page }: { page: ToolPromptPage }) {
  const href = TOOL_PROMPTS[page];
  const tool = TOOLS.find((t) => t.href === href);
  const preview = toolPreview(href);
  if (!tool || !preview) throw new Error(`No tool or preview for ${href}`);
  return <ScrollPromptCard label={tool.label} href={tool.href} figure={preview.figure} caption={preview.caption} visual={preview.visual} />;
}
