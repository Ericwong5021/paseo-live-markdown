import {
  type PluginSurfaceProps,
  type SettingsState,
  useSettings,
  useTranslation,
} from "@getpaseo/plugin/client";
import {
  Loading,
  SettingsAction,
  SettingsCard,
  SettingsSection,
  SettingsSelect,
} from "@getpaseo/plugin/client/ui";
import { useMemo } from "react";
import { Text } from "react-native";
import { type OpenView, viewSettings } from "../shared/settings";
import { messages } from "./messages";
import type { OpenViewKey } from "./open-view";

type ReadySettings = Extract<SettingsState<typeof viewSettings.schema>, { status: "ready" }>;

/** Settings → Plugins → Paseo-markdown: the view each kind of tab opens in on this device. */
export function ViewSettingsScreen({ theme }: PluginSurfaceProps) {
  const { t } = useTranslation(messages);
  const settings = useSettings(viewSettings);
  const textStyle = useMemo(() => ({ color: theme.colors.foreground }), [theme]);

  if (settings.status === "loading") return <Loading />;
  if (settings.status !== "ready") {
    return (
      <SettingsSection title={t("defaultViews")}>
        <Text style={textStyle}>{settings.error}</Text>
        <SettingsCard>
          <SettingsAction
            label={t("settingsUnavailable")}
            actionLabel={t("retry")}
            onPress={() => void settings.reload()}
          />
          {settings.status === "invalid" ? (
            <SettingsAction
              label={t("restoreDefaults")}
              actionLabel={t("reset")}
              onPress={() => void settings.reset()}
            />
          ) : null}
        </SettingsCard>
      </SettingsSection>
    );
  }
  return <ViewSettingsForm settings={settings} />;
}

function ViewSettingsForm({ settings }: { settings: ReadySettings }) {
  const { t } = useTranslation(messages);
  const options = useMemo(
    () => [
      { value: "write" as const, label: t("write") },
      { value: "split" as const, label: t("split") },
      { value: "preview" as const, label: t("preview") },
    ],
    [t],
  );
  const change = (key: OpenViewKey) => (view: OpenView) => {
    void settings.save({ ...settings.values, [key]: view }, settings.revision);
  };

  return (
    <SettingsSection title={t("defaultViews")} info={t("defaultViewsInfo")}>
      <SettingsCard>
        <SettingsSelect
          label={t("existingFileView")}
          hint={t("existingFileViewHint")}
          value={settings.values.existingFile}
          options={options}
          disabled={settings.saving}
          error={settings.saveError}
          onValueChange={change("existingFile")}
          testID="live-markdown-setting-existing-file"
        />
        <SettingsSelect
          label={t("newFileView")}
          hint={t("newFileViewHint")}
          value={settings.values.newFile}
          options={options}
          disabled={settings.saving}
          onValueChange={change("newFile")}
          testID="live-markdown-setting-new-file"
        />
      </SettingsCard>
    </SettingsSection>
  );
}
