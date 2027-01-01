"use client";

import { useEffect, useRef, useState } from "react";

type Lang = "ko" | "en";
type Device = "android" | "ios" | "windows" | "mac";
type InstallPrompt = Event & {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform?: string }>;
};

function deviceType(): Device {
  const ua = navigator.userAgent;
  const platform = navigator.platform;
  if (/iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  if (/Mac/i.test(platform) || /Macintosh/i.test(ua)) return "mac";
  return "windows"; // Windows/Linux and other desktop browsers use Ctrl+D.
}

const devices: { id: Device; label: string }[] = [
  { id: "android", label: "Android" },
  { id: "ios", label: "iPhone / iPad" },
  { id: "windows", label: "Windows / PC" },
  { id: "mac", label: "Mac" },
];

export default function AddShortcut({ language }: { language: Lang }) {
  const ko = language === "ko";
  const dialog = useRef<HTMLDialogElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  const promptRef = useRef<InstallPrompt | null>(null);
  const busyRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [device, setDevice] = useState<Device>("windows");
  const [canInstall, setCanInstall] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<"accepted" | "dismissed" | "unavailable" | null>(null);

  useEffect(() => {
    const handlePrompt = (event: Event) => {
      const candidate = event as InstallPrompt;
      if (typeof candidate.prompt !== "function" || !candidate.userChoice) return;
      event.preventDefault();
      promptRef.current = candidate;
      setCanInstall(true);
      setNotice(null);
    };
    const handleInstalled = () => {
      promptRef.current = null;
      setCanInstall(false);
      setInstalled(true);
      setNotice(null);
    };
    window.addEventListener("beforeinstallprompt", handlePrompt);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handlePrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  function show() {
    const d = dialog.current;
    if (!d || d.open) return;
    setDevice(deviceType());
    if (window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true) {
      setInstalled(true);
    }
    if (typeof d.showModal === "function") d.showModal();
    else d.setAttribute("open", "");
    setOpen(true);
  }

  function afterClose() {
    setOpen(false);
    launch.current?.focus();
  }

  function close() {
    const d = dialog.current;
    if (!d) return;
    if (typeof d.close === "function") d.close();
    else {
      d.removeAttribute("open");
      afterClose();
    }
  }

  async function install() {
    if (busyRef.current) return;
    const candidate = promptRef.current;
    if (!candidate) {
      setNotice("unavailable");
      return;
    }
    // Each browser install prompt can only be used once. Invoke it directly in this click handler.
    promptRef.current = null;
    setCanInstall(false);
    busyRef.current = true;
    setBusy(true);
    try {
      await candidate.prompt();
      const choice = await candidate.userChoice;
      setNotice(choice.outcome);
    } catch {
      setNotice("unavailable");
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  }

  const instructions: Record<Device, { title: string; install: string; bookmark: string; href: string; guide: string }> = {
    android: {
      title: ko ? "안드로이드 홈 화면" : "Android home screen",
      install: ko ? "Chrome에서 사이트를 열고 ⋮ 더보기 → 설치 및 바로가기 만들기 → 설치 또는 바로가기 만들기를 선택하세요. 이전 버전에서는 ‘홈 화면에 추가’로 표시됩니다." : "Open the site in Chrome, tap ⋮ → Install and create shortcut → Install or Create shortcut. Older versions may say Add to Home screen.",
      bookmark: ko ? "Chrome의 ⋮ 더보기 → 별(☆) 또는 북마크에 추가를 누르세요." : "Open Chrome’s ⋮ menu and tap the star or Add to bookmarks.",
      href: "https://support.google.com/chrome/answer/15085120?co=GENIE.Platform%3DAndroid",
      guide: ko ? "Chrome 공식 바로가기 안내 ↗" : "Official Chrome shortcut help ↗",
    },
    ios: {
      title: ko ? "아이폰·아이패드 홈 화면" : "iPhone and iPad home screen",
      install: ko ? "Safari에서 사이트를 열고 공유(공유 아이콘) → 홈 화면에 추가 → 추가를 선택하세요. 항목이 없다면 공유 메뉴에서 동작을 편집하세요. ‘웹 앱으로 열기’ 옵션이 보이면 선택할 수 있습니다." : "In Safari, open the site, use Share → Add to Home Screen → Add. If the action is missing, edit the available actions. Enable Open as Web App if offered.",
      bookmark: ko ? "Safari 공유 메뉴에서 북마크 추가를 선택하세요." : "In Safari’s Share menu, choose Add Bookmark.",
      href: "https://support.apple.com/guide/iphone/iphea86e5236/ios",
      guide: ko ? "Apple 공식 홈 화면 안내 ↗" : "Official Apple Home Screen help ↗",
    },
    windows: {
      title: ko ? "Windows PC·바탕화면" : "Windows PC / desktop",
      install: ko ? "Chrome: ⋮ → 전송, 저장 및 공유 → 페이지를 앱으로 설치. Edge: ⋯ → 기타 도구 → 앱 → 이 사이트를 앱으로 설치. 설치 후 브라우저 앱 관리에서 바탕화면 바로가기를 만들 수 있습니다." : "Chrome: ⋮ → Cast, save and share → Install page as app. Edge: ⋯ → More tools → Apps → Install this site as an app. After installation, create a desktop shortcut from the browser’s app manager.",
      bookmark: ko ? "Ctrl + D를 누르거나 주소창의 별(☆)을 클릭해 현재 페이지를 저장하세요." : "Press Ctrl + D or click the address bar’s star to save the current page.",
      href: "https://support.microsoft.com/edge/install-manage-or-uninstall-apps-in-microsoft-edge",
      guide: ko ? "Edge 공식 앱 설치 안내 ↗" : "Official Edge app help ↗",
    },
    mac: {
      title: ko ? "Mac에서 빠른 접속" : "Quick access on Mac",
      install: ko ? "Chrome에서 ⋮ → 전송, 저장 및 공유 → 페이지를 앱으로 설치를 선택하거나 Safari에서 지원되는 웹 앱 추가 기능을 이용하세요." : "In Chrome, choose ⋮ → Cast, save and share → Install page as app, or use Safari’s web app option where available.",
      bookmark: ko ? "Command(⌘) + D 또는 브라우저의 북마크 메뉴를 선택해 현재 페이지를 저장하세요." : "Press Command (⌘) + D or use your browser’s bookmark menu to save the current page.",
      href: "https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DDesktop",
      guide: ko ? "Chrome 공식 웹 앱 안내 ↗" : "Official Chrome web app help ↗",
    },
  };
  const info = instructions[device];

  return <>
    <button ref={launch} type="button" onClick={show} aria-haspopup="dialog" aria-expanded={open}
      aria-label={ko ? "바로가기 추가" : "Add shortcut"} title={ko ? "바로가기 추가" : "Add shortcut"}
      className="flex h-11 w-[50px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border border-[#d9c7b4] bg-white text-[#6f4e37] transition hover:border-[#6f4e37] hover:bg-[#f6eee4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a67c52] xl:w-11 2xl:w-auto 2xl:flex-row 2xl:gap-1.5 2xl:px-2.5">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="size-4 xl:size-5" aria-hidden="true">
        <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5V21l-7-4.5L5 21Z"/>
        <path d="M9 9.5h6M12 6.5v6"/>
      </svg>
      <span aria-hidden="true" className="text-[9px] font-bold leading-none xl:hidden">{ko ? "바로가기" : "Shortcut"}</span>
      <span aria-hidden="true" className="hidden whitespace-nowrap text-xs font-bold 2xl:inline">{ko ? "바로가기 추가" : "Add shortcut"}</span>
    </button>

    <dialog ref={dialog} onClose={afterClose} aria-labelledby="fourfeetz-shortcut-title"
      onClick={event => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-3xl border border-[#e6d8c8] bg-[#fbf7f0] p-0 text-[#2b2119] shadow-2xl backdrop:bg-black/45">
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black tracking-[.16em] text-[#a67c52]">FOURFEETZ · QUICK ACCESS</p>
            <h2 id="fourfeetz-shortcut-title" className="mt-2 text-2xl font-black">{ko ? "포피츠 바로가기 추가" : "Add FourFeetz shortcut"}</h2>
          </div>
          <button type="button" aria-label={ko ? "닫기" : "Close"} onClick={close}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[#d9c7b4] bg-white text-xl text-[#6f4e37] focus-visible:ring-2 focus-visible:ring-[#a67c52]">×</button>
        </div>
        <p className="mt-3 text-sm leading-6 text-[#76685d]">{ko ? "별도 앱스토어 다운로드 없이 웹사이트를 편리하게 다시 열 수 있습니다. 북마크나 설치는 브라우저에서 직접 확인해야 하며 인터넷 연결이 필요합니다." : "Open the website quickly without a separate app-store download. Your browser must confirm bookmarks or installation. An internet connection is required."}</p>
        <div className="mt-4 rounded-2xl border border-[#e6d8c8] bg-white p-4 text-sm">
          {installed ? <p className="font-bold text-[#286142]" role="status">{ko ? "현재 웹 앱으로 열려 있거나 이 브라우저에서 설치가 확인되었습니다." : "The site is open as a web app, or installation has been detected in this browser."}</p>
            : canInstall || busy ? <button type="button" disabled={busy} onClick={install} className="w-full rounded-xl bg-[#6f4e37] px-4 py-3 font-bold text-white focus-visible:ring-2 focus-visible:ring-[#a67c52] disabled:opacity-60">{busy ? (ko ? "브라우저 확인 중…" : "Waiting for browser…") : (ko ? "웹 앱 설치하기" : "Install web app")}</button>
            : <p className="font-bold text-[#6f4e37]">{ko ? "기기별 안내에 따라 홈 화면이나 바탕화면에 추가해 보세요." : "Follow your device’s steps to add a home screen or desktop shortcut."}</p>}
          {!installed && notice && <p role="status" className="mt-2 text-sm leading-6 text-[#76685d]">{notice === "accepted" ? (ko ? "브라우저의 설치 요청을 승인했습니다. 기기에서 실제 아이콘이 추가되었는지 확인해 주세요." : "The browser prompt was accepted. Check your device to confirm the icon was added.") : notice === "dismissed" ? (ko ? "설치 요청이 닫혔습니다. 아래 방법으로 직접 추가할 수 있습니다." : "The prompt was dismissed. You can still add a shortcut manually.") : (ko ? "지금은 자동 설치 안내를 열 수 없습니다. 아래 방법을 이용해 주세요." : "The automatic prompt is unavailable. Use the steps below.")}</p>}
        </div>
        <fieldset className="mt-5">
          <legend className="text-sm font-black text-[#6f4e37]">{ko ? "사용하는 기기 선택" : "Choose your device"}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {devices.map(item => <button key={item.id} type="button" aria-pressed={device === item.id} onClick={() => setDevice(item.id)} className={"rounded-xl border px-2 py-2.5 text-xs font-bold focus-visible:ring-2 focus-visible:ring-[#a67c52] "+(device===item.id ? "border-[#6f4e37] bg-[#6f4e37] text-white" : "border-[#d9c7b4] bg-white text-[#6f4e37]")}>{item.label}</button>)}
          </div>
        </fieldset>
        <div className="mt-3 rounded-2xl border border-[#e6d8c8] bg-white p-4">
          <h3 className="text-base font-black">{info.title}</h3>
          <p className="mt-2 text-sm leading-7 text-[#5b4a3d]">{info.install}</p>
          <h4 className="mt-4 border-t border-[#e6d8c8] pt-3 text-sm font-black">{ko ? "즐겨찾기 / 북마크" : "Bookmark / favorites"}</h4>
          <p className="mt-1 text-sm leading-7 text-[#5b4a3d]">{info.bookmark}</p>
          <a className="mt-3 inline-block text-xs font-bold text-[#6f4e37] underline underline-offset-4" href={info.href} target="_blank" rel="noopener noreferrer">{info.guide}</a>
        </div>
        {device === "windows" && <div className="mt-3 rounded-2xl border border-[#e6d8c8] bg-white p-4">
          <h3 className="text-sm font-black">{ko ? "Windows 인터넷 바로가기 파일" : "Windows Internet shortcut file"}</h3>
          <p className="mt-2 text-xs leading-6 text-[#76685d]">{ko ? "아래 파일에는 포피츠 홈페이지 주소만 들어 있습니다. 원할 때 내려받아 바탕화면으로 옮긴 후 열 수 있습니다. 다운로드만으로 바탕화면에 자동 등록되지는 않습니다." : "This file contains only the FourFeetz homepage URL. Download it if you wish, then move it to your desktop and open it. Downloading does not place it on the desktop automatically."}</p>
          <a href={ko ? "/downloads/fourfeetz-ko.url" : "/downloads/fourfeetz-en.url"} download="FourFeetz.url" className="mt-3 inline-flex rounded-xl border border-[#d9c7b4] px-4 py-2 text-sm font-bold text-[#6f4e37] hover:bg-[#f6eee4] focus-visible:ring-2 focus-visible:ring-[#a67c52]">{ko ? "바로가기 파일 내려받기 (.url)" : "Download shortcut (.url)"}</a>
        </div>}
        <p className="mt-4 text-xs leading-6 text-[#76685d]">{ko ? "메뉴 이름은 브라우저 버전과 기기에 따라 달라질 수 있습니다. 웹 앱은 포피츠 기본 홈페이지(한국어)에서 시작하며 상단 EN/KO 메뉴로 언어를 바꿀 수 있습니다." : "Menu labels vary by browser and device. The installed web app opens the primary Korean homepage; use the EN/KO switch to change languages."}</p>
      </div>
    </dialog>
  </>;
}
