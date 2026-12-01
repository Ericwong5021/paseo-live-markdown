import { useSettings } from "@getpaseo/plugin/client";
import { type OpenView, viewSettings } from "../shared/settings";

export type OpenViewKey = "existingFile" | "newFile";

/**
 * The view a new web tab opens in, from this device's settings. Undefined while the settings
 * load. If they can't be read, tabs open in split, the plugin's original default.
 */
export function useOpenView(key: OpenViewKey): OpenView | undefined {
  const settings = useSettings(viewSettings);
  if (settings.status === "loading") return undefined;
  return settings.status === "ready" ? settings.values[key] : "split";
}
