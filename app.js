(() => {
  const cfg = window.RADIO_CONFIG || {};
  const audio = document.getElementById("radioAudio");
  const button = document.getElementById("playButton");
  const icon = document.getElementById("playIcon");
  const label = document.getElementById("playText");
  const status = document.getElementById("playerStatus");
  const admin = document.getElementById("adminLink");
  const title = document.getElementById("trackTitle");
  const artist = document.getElementById("trackArtist");
  document.getElementById("year").textContent = new Date().getFullYear();

  if (cfg.adminUrl && /^https:\/\//i.test(cfg.adminUrl)) {
    admin.href = cfg.adminUrl;
  } else {
    admin.addEventListener("click", event => {
      event.preventDefault();
      status.textContent = "Panel zostanie podłączony po skonfigurowaniu serwera.";
    });
  }

  button.addEventListener("click", async () => {
    if (!cfg.streamUrl || !/^https:\/\//i.test(cfg.streamUrl)) {
      status.textContent = "Radio nie jest jeszcze podłączone. Najpierw uruchom serwer i wpisz adres strumienia w config.js.";
      return;
    }

    if (!audio.paused) {
      audio.pause();
      icon.textContent = "▶";
      label.textContent = "SŁUCHAJ RADIA";
      status.textContent = "Odtwarzanie wstrzymane.";
      return;
    }

    try {
      if (!audio.src) audio.src = cfg.streamUrl;
      status.textContent = "Łączenie z radiem…";
      await audio.play();
      icon.textContent = "Ⅱ";
      label.textContent = "PAUZA";
      status.textContent = "Połączono. Miłego słuchania!";
    } catch (error) {
      status.textContent = "Nie udało się połączyć. Sprawdź adres strumienia i spróbuj ponownie.";
    }
  });

  audio.addEventListener("playing", () => {
    icon.textContent = "Ⅱ";
    label.textContent = "PAUZA";
  });
  audio.addEventListener("pause", () => {
    icon.textContent = "▶";
    label.textContent = "SŁUCHAJ RADIA";
  });
  audio.addEventListener("error", () => {
    status.textContent = "Strumień jest chwilowo niedostępny.";
  });

  if (cfg.nowPlayingUrl && /^https:\/\//i.test(cfg.nowPlayingUrl)) {
    const refresh = async () => {
      try {
        const response = await fetch(cfg.nowPlayingUrl, { cache: "no-store" });
        if (!response.ok) return;
        const data = await response.json();
        const song = data?.now_playing?.song;
        if (song) {
          title.textContent = song.title || "Nocne.Dźwięki";
          artist.textContent = song.artist || "Na antenie";
        }
      } catch {
        // Metadata is optional; the player remains usable when it is unavailable.
      }
    };

    refresh();
    setInterval(refresh, 30000);
  }

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
