import { useState, useEffect } from "react";
import "./InstallPrompt.css";

function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="install-banner">
      <img src="/lion.svg" alt="FamX" className="install-banner__icon" />
      <div className="install-banner__text">
        <strong>Install FamX</strong>
        <span>Add to your home screen for the best experience</span>
      </div>
      <div className="install-banner__actions">
        <button className="install-banner__btn install" onClick={handleInstall}>
          Install
        </button>
        <button className="install-banner__btn dismiss" onClick={handleDismiss}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default InstallPrompt;
