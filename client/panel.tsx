import { type PluginFilePanelProps, useTabState } from "@getpaseo/plugin/client";
import { Loading } from "@getpaseo/plugin/client/ui";
import { useCallback, useEffect } from "react";
import {
  defaultNativeView,
  documentViewSchema,
  MarkdownDocumentView,
  type PanelView,
} from "./document-view";
import { useOpenView } from "./open-view";
import { useMarkdownDocument } from "./use-document";

/** A Markdown file tab: the shared writing surface over Paseo's file handle. */
export function LiveMarkdownPanel({ file, tab, theme, layout }: PluginFilePanelProps) {
  const isWeb = layout.platform === "web";
  const openView = useOpenView("existingFile");
  // A tab with no saved view is opening for the first time.
  const opening = isWeb && !documentViewSchema.safeParse(tab.state).success;
  const [state, setState] = useTabState(
    tab,
    documentViewSchema,
    isWeb ? { view: openView ?? "split", previewLeft: true } : defaultNativeView,
  );
  const document = useMarkdownDocument(file, tab);
  const setView = useCallback((view: PanelView) => setState({ ...state, view }), [setState, state]);

  // Save the opening view in the tab, so a later settings change leaves open tabs as they are.
  useEffect(() => {
    if (opening && openView) setState({ view: openView, previewLeft: true });
  }, [opening, openView, setState]);

  if (opening && !openView) return <Loading />;

  return (
    <MarkdownDocumentView
      document={document}
      size={file.size}
      view={state.view}
      onViewChange={setView}
      previewLeft={state.previewLeft}
      onSwapPanes={() => setState({ ...state, previewLeft: !state.previewLeft })}
      theme={theme}
      layout={layout}
    />
  );
}
