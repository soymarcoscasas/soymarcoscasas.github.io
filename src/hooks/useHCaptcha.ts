"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import type { Theme } from "@/lib/theme";

interface RenderParams {
  sitekey: string;
  theme: "light" | "dark";
  hl: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": (code: string) => void;
}

interface HCaptchaApi {
  render(container: HTMLElement, params: RenderParams): string;
  reset(widgetId?: string): void;
  remove(widgetId: string): void;
}

declare global {
  interface Window {
    hcaptcha?: HCaptchaApi;
    onHCaptchaLoad?: () => void;
  }
}

const SCRIPT_SRC =
  "https://js.hcaptcha.com/1/api.js?render=explicit&hl=es&recaptchacompat=off&onload=onHCaptchaLoad";

let loading: Promise<HCaptchaApi> | null = null;

function loadHCaptcha(): Promise<HCaptchaApi> {
  if (window.hcaptcha) return Promise.resolve(window.hcaptcha);
  loading ??= new Promise<HCaptchaApi>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => {
      script.remove();
      loading = null;
      reject(new Error("hCaptcha no se ha podido cargar"));
    };
    window.onHCaptchaLoad = () => (window.hcaptcha ? resolve(window.hcaptcha) : fail());
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  });
  return loading;
}

export type CaptchaStatus = "idle" | "loading" | "ready" | "load-error" | "challenge-error";

export function useHCaptcha(enabled: boolean, sitekey: string) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string | null>(null);
  const widgetThemeRef = useRef<Theme | null>(null);
  const theme = useTheme();
  const [token, setToken] = useState("");
  const [rendered, setRendered] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [challengeFailed, setChallengeFailed] = useState(false);

  useEffect(() => {
    if (!enabled || loadFailed || theme === null) return;
    if (widgetRef.current !== null && widgetThemeRef.current === theme) return;
    let cancelled = false;

    loadHCaptcha().then(
      (api) => {
        const container = containerRef.current;
        if (cancelled || !container) return;
        // El tema del widget no se puede cambiar: se sustituye y hay que verificar de nuevo.
        if (widgetRef.current !== null) {
          api.remove(widgetRef.current);
          setToken("");
          setChallengeFailed(false);
        }
        widgetThemeRef.current = theme;
        widgetRef.current = api.render(container, {
          sitekey,
          theme,
          hl: "es",
          callback: (value) => {
            setToken(value);
            setChallengeFailed(false);
          },
          "expired-callback": () => setToken(""),
          "error-callback": () => {
            setToken("");
            setChallengeFailed(true);
          },
        });
        setRendered(true);
      },
      () => {
        if (!cancelled) setLoadFailed(true);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [enabled, loadFailed, sitekey, theme]);

  const reset = useCallback(() => {
    if (widgetRef.current !== null) window.hcaptcha?.reset(widgetRef.current);
    setToken("");
    setChallengeFailed(false);
  }, []);

  const retry = useCallback(() => setLoadFailed(false), []);

  const status: CaptchaStatus = !enabled
    ? "idle"
    : loadFailed
      ? "load-error"
      : !rendered
        ? "loading"
        : challengeFailed
          ? "challenge-error"
          : "ready";

  return { containerRef, token, status, reset, retry };
}
