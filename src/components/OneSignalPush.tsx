"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { withBase } from "@/lib/withBase";

// ---------------------------------------------------------------------------
// OneSignalPush — nyalakan Web Push untuk notifikasi ulang tahun.
// ---------------------------------------------------------------------------
// SDK hanya dimuat di produksi (dev tidak perlu service worker tambahan).
// Worker OneSignal sengaja diletakkan di sub-folder dengan scope sendiri,
// supaya tidak bentrok dengan sw.js milik PWA yang sudah ada.
// Izin TIDAK diminta otomatis: harus dari tap tombol (syarat iOS).

type PushStatus = "loading" | "unsupported" | "default" | "granted" | "denied";

type OneSignalSdk = {
  init: (options: Record<string, unknown>) => Promise<void>;
  Notifications: {
    isPushSupported: () => boolean;
    permission: boolean;
    requestPermission: () => Promise<void> | void;
    addEventListener: (
      event: "permissionChange",
      listener: (permission: boolean) => void,
    ) => void;
  };
};

declare global {
  interface Window {
    OneSignalDeferred?: Array<(sdk: OneSignalSdk) => void | Promise<void>>;
    OneSignal?: OneSignalSdk;
  }
}

function statusOf(sdk: OneSignalSdk): PushStatus {
  if (!sdk.Notifications.isPushSupported()) return "unsupported";
  if (sdk.Notifications.permission) return "granted";
  const native =
    typeof Notification === "undefined" ? "default" : Notification.permission;
  return native === "denied" ? "denied" : "default";
}

export default function OneSignalPush() {
  const appId = site.oneSignalAppId;
  const enabled = process.env.NODE_ENV === "production" && Boolean(appId);
  const [status, setStatus] = useState<PushStatus>("loading");

  useEffect(() => {
    if (!enabled) return;

    const queue = (window.OneSignalDeferred =
      window.OneSignalDeferred || []);
    queue.push(async (sdk) => {
      try {
        await sdk.init({
          appId,
          // Path relatif dari origin (tanpa garis miring awal).
          serviceWorkerPath: withBase(
            "/push/onesignal/OneSignalSDKWorker.js",
          ).replace(/^\//, ""),
          serviceWorkerParam: { scope: withBase("/push/onesignal/") },
          notifyButton: { enable: false },
          welcomeNotification: { disable: true },
          autoResubscribe: true,
          // Jangan munculkan prompt sendiri; izin hanya lewat tombol di bawah.
          promptOptions: {
            slidedown: { prompts: [{ type: "push", autoPrompt: false }] },
          },
        });
        setStatus(statusOf(sdk));
        sdk.Notifications.addEventListener("permissionChange", () => {
          setStatus(statusOf(sdk));
        });
      } catch {
        setStatus("unsupported");
      }
    });

    if (!document.querySelector("script[data-onesignal-sdk]")) {
      const script = document.createElement("script");
      script.src =
        "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
      script.defer = true;
      script.dataset.onesignalSdk = "1";
      script.onerror = () => setStatus("unsupported");
      document.head.appendChild(script);
    }
  }, [appId, enabled]);

  if (!enabled || status === "loading") return null;

  if (status === "granted") {
    return (
      <p className="mt-4 text-center text-xs text-foreground/70">
        <span className="text-primary" aria-hidden="true">
          ✓{" "}
        </span>
        Notifikasi ulang tahun aktif di perangkat ini.
      </p>
    );
  }

  if (status === "denied") {
    return (
      <p className="mt-4 text-center text-xs text-foreground/60">
        Notifikasi diblokir. Aktifkan lewat setelan situs di browser.
      </p>
    );
  }

  if (status === "unsupported") {
    return (
      <p className="mt-4 text-center text-xs leading-relaxed text-foreground/60">
        Browser ini belum mendukung notifikasi. Di iPhone, pasang dulu situs
        ini ke layar utama.
      </p>
    );
  }

  const enable = async () => {
    const sdk = window.OneSignal;
    if (!sdk) return;
    try {
      await sdk.Notifications.requestPermission();
    } catch {
      // diabaikan; status tetap mengikuti izin browser
    }
    setStatus(statusOf(sdk));
  };

  return (
    <div className="mt-4 flex justify-center">
      <button
        type="button"
        onClick={enable}
        className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/80 px-4 text-xs font-medium text-primary shadow-sm backdrop-blur-sm transition active:scale-95"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" />
          <path d="M10 21a2 2 0 0 0 4 0" />
        </svg>
        Nyalakan notif ulang tahun
      </button>
    </div>
  );
}
