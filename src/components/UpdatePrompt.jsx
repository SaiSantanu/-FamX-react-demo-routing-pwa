import { useState, useEffect } from "react";
import "./UpdatePrompt.css";

function UpdatePrompt() {
  const [waitingWorker, setWaitingWorker] = useState(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const handleUpdate = (registration) => {
      if (registration.waiting) {
        // A new SW is already waiting
        setWaitingWorker(registration.waiting);
        setShowBanner(true);
      }

      registration.addEventListener("updatefound", () => {
        const newWorker = registration.installing;
        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
            // New version is ready and waiting
            setWaitingWorker(newWorker);
            setShowBanner(true);
          }
        });
      });
    };

    navigator.serviceWorker.ready.then(handleUpdate);

    // Also check periodically (every 60s) for updates in background
    const interval = setInterval(() => {
      navigator.serviceWorker.ready.then((reg) => reg.update());
    }, 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const handleUpdate = () => {
    if (!waitingWorker) return;
    // Tell the new SW to take over
    waitingWorker.postMessage("SKIP_WAITING");
    // Reload once the new SW is active
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.location.reload();
    });
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="update-banner">
      <div className="update-banner__icon">🦁</div>
      <div className="update-banner__text">
        <strong>New update available!</strong>
        <span>Refresh to get the latest version of FamX</span>
      </div>
      <div className="update-banner__actions">
        <button className="update-banner__btn update" onClick={handleUpdate}>
          Update now
        </button>
        <button className="update-banner__btn dismiss" onClick={() => setShowBanner(false)}>
          ✕
        </button>
      </div>
    </div>
  );
}

export default UpdatePrompt;
