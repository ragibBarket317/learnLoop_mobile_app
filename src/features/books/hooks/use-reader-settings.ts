import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

import { ZOOM } from "../lib/reading-modes";
import type { ReadingMode } from "../types";

const STORAGE_KEY = "learnloop:reader";

type ReaderSettings = { mode: ReadingMode; zoom: number };

const DEFAULTS: ReaderSettings = { mode: "sepia", zoom: ZOOM.default };

async function readSaved(): Promise<ReaderSettings> {
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) ?? "null");
    if (saved && typeof saved.zoom === "number" && typeof saved.mode === "string") return saved;
  } catch {
    // Storage broken: use the defaults.
  }
  return DEFAULTS;
}

/** Reading mode and zoom, remembered on this phone. */
export function useReaderSettings() {
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULTS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    readSaved().then((saved) => {
      setSettings(saved);
      setIsLoaded(true);
    });
  }, []);

  useEffect(() => {
    // Wait for the saved settings, so the defaults don't overwrite them.
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings)).catch(() => {
      // Not saved: the settings still apply until the app closes.
    });
  }, [settings, isLoaded]);

  function setMode(mode: ReadingMode) {
    setSettings((current) => ({ ...current, mode }));
  }

  function changeZoom(delta: number) {
    setSettings((current) => {
      const zoom = Math.min(ZOOM.max, Math.max(ZOOM.min, current.zoom + delta));
      return { ...current, zoom };
    });
  }

  return { ...settings, setMode, changeZoom };
}
