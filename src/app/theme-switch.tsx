"use client";

import { useEffect, useState } from "react";
import { SegmentedControl } from "@/components/SegmentedControl";
import { MoonIcon, SunIcon } from "@/components/ThemeIcons";
import { isTheme, THEME_KEY, type Theme } from "@/design/theme";

const DARK_DEVICE = "(prefers-color-scheme: dark)";

/** The theme in force: the Cook's choice, applied to the page, or else the device's setting. */
function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (isTheme(chosen)) return chosen;
  return matchMedia(DARK_DEVICE).matches ? "dark" : "light";
}

/** The theme in force, following the device until the Cook chooses, and the Cook's choice once made. */
function useTheme(): [Theme | undefined, (chosen: Theme) => void] {
  // Unknown until the page is live, since the static page can't see the device or the choice.
  const [theme, setTheme] = useState<Theme>();
  useEffect(() => {
    setTheme(currentTheme());
    // While nothing's chosen, follow the device as it changes.
    const device = matchMedia(DARK_DEVICE);
    const follow = () => setTheme(currentTheme());
    device.addEventListener("change", follow);
    // And follow a choice made elsewhere, such as the switch in the header's bar.
    const chosen = new MutationObserver(follow);
    chosen.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      device.removeEventListener("change", follow);
      chosen.disconnect();
    };
  }, []);

  const choose = (chosen: Theme) => {
    document.documentElement.dataset.theme = chosen;
    try {
      localStorage.setItem(THEME_KEY, chosen);
    } catch {
      // Storage can be unavailable (a private window, say); the choice still holds for this page.
    }
    setTheme(chosen);
  };
  return [theme, choose];
}

/**
 * Light or Dark, in the header. Until the Cook chooses, the page follows the device and this shows
 * which that is; a choice overrides it, and is kept in the browser for later visits (ADR 0004).
 */
export function ThemeSwitch() {
  const [theme, choose] = useTheme();
  return (
    <SegmentedControl
      label="Theme"
      iconsOnly
      options={[
        { value: "light", label: "Light", icon: <SunIcon /> },
        { value: "dark", label: "Dark", icon: <MoonIcon /> },
      ]}
      value={theme}
      onChange={choose}
    />
  );
}

/** The theme as one button, where there's no room for both: it shows, and is named for, the theme it changes to. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, choose] = useTheme();
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      className={className}
      aria-label={next === "dark" ? "Dark theme" : "Light theme"}
      onClick={() => choose(next)}
      disabled={!theme}
    >
      {next === "dark" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}
