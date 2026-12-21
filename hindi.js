const sceneVideo = document.getElementById("sceneVideo");
const scene = document.querySelector(".scene");
const indiaTime = document.getElementById("indiaTime");
const listenerStatus = document.getElementById("listenerStatus");
const listenerCountElement = document.getElementById("listenerCount");
const spotifyMount = document.getElementById("spotifyEmbed");
const spotifyFrameContainer = document.querySelector(".spotify-embed");
const spotifyLoading = document.getElementById("spotifyLoading");

let activeBackgroundVideo = "";
let activeSceneName = "";
let spotifyIsPlaying = false;
let listenerSocket = null;
let listenerReconnectTimer = null;
let listenerPingTimer = null;
let listenerReconnectDelay = 1000;
let listenerLastPongAt = 0;
let listenerPageIsLeaving = false;

function getIndiaHour() {
  return Number(new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    hourCycle: "h23"
  }).format(new Date()));
}

function updateBackgroundScene() {
  const hour = getIndiaHour();
  const sceneName = hour >= 5 && hour < 16
    ? "morning"
    : hour >= 16 && hour < 20
      ? "evening"
      : "night";

  if (sceneName !== activeSceneName) {
    scene.classList.remove("morning", "evening", "night");
    scene.classList.add(sceneName);
    activeSceneName = sceneName;
  }

  const source = sceneName === "morning"
    ? sceneVideo.dataset.morningSrc
    : sceneName === "evening"
      ? sceneVideo.dataset.eveningSrc
      : sceneVideo.dataset.nightSrc;

  sceneVideo.muted = true;
  sceneVideo.volume = 0;
  if (source !== activeBackgroundVideo) {
    sceneVideo.pause();
    activeBackgroundVideo = source;
    sceneVideo.src = source;
    sceneVideo.load();
  }
  if (sceneVideo.paused) sceneVideo.play().catch(function () {});
}

function updateIndiaTime() {
  indiaTime.textContent = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date()).toUpperCase();
}

function renderListenerCount(state, count) {
  listenerStatus.dataset.state = state;
  listenerCountElement.textContent = state === "live" && Number.isSafeInteger(count)
    ? count.toLocaleString("en-IN")
    : "—";
  listenerStatus.setAttribute(
    "aria-label",
    state === "live"
      ? `${count} ${count === 1 ? "person is" : "people are"} listening`
      : state === "connecting"
        ? "Connecting to live listener count"
        : "Live listener count unavailable"
  );
}

function sendListenerActivity(active) {
  if (listenerSocket && listenerSocket.readyState === WebSocket.OPEN) {
    listenerSocket.send(JSON.stringify({
      type: "activity",
      active: Boolean(active && !listenerPageIsLeaving)
    }));
  }
}

function scheduleListenerReconnect() {
  if (listenerPageIsLeaving || listenerReconnectTimer !== null) return;
  const delay = listenerReconnectDelay;
  listenerReconnectDelay = Math.min(listenerReconnectDelay * 2, 30000);
  listenerReconnectTimer = window.setTimeout(function () {
    listenerReconnectTimer = null;
    connectListenerCounter();
  }, delay);
}

function connectListenerCounter() {
  if (listenerPageIsLeaving) return;
  if (!window.WebSocket || !window.location.host) {
    renderListenerCount("offline", null);
    return;
  }
  if (listenerSocket && listenerSocket.readyState < WebSocket.CLOSING) return;

  renderListenerCount("connecting", null);
  const endpoint = new URL("/api/listeners", window.location.href);
  endpoint.protocol = endpoint.protocol === "https:" ? "wss:" : "ws:";
  const socket = new WebSocket(endpoint.toString());
  listenerSocket = socket;

  socket.addEventListener("open", function () {
    listenerReconnectDelay = 1000;
    listenerLastPongAt = Date.now();
    sendListenerActivity(spotifyIsPlaying);
    listenerPingTimer = window.setInterval(function () {
      if (socket.readyState !== WebSocket.OPEN) return;
      if (Date.now() - listenerLastPongAt > 50000) {
        socket.close(4000, "Listener counter heartbeat timed out");
        return;
      }
      socket.send("ping");
    }, 20000);
  });

  socket.addEventListener("message", function (event) {
    if (event.data === "pong") {
      listenerLastPongAt = Date.now();
      return;
    }
    try {
      const message = JSON.parse(event.data);
      if (message.type === "count" && Number.isSafeInteger(message.count)) {
        listenerLastPongAt = Date.now();
        renderListenerCount("live", message.count);
      }
    } catch (error) {
      console.warn("Ignored an unreadable listener-counter message.", error);
    }
  });

  socket.addEventListener("close", function () {
    if (listenerPingTimer !== null) {
      window.clearInterval(listenerPingTimer);
      listenerPingTimer = null;
    }
    if (listenerSocket === socket) {
      listenerSocket = null;
      renderListenerCount("offline", null);
      scheduleListenerReconnect();
    }
  });

  socket.addEventListener("error", function () {
    socket.close();
  });
}

function showSpotifyFallback() {
  if (!spotifyLoading) return;
  spotifyLoading.textContent = "Spotify could not load here. Open the playlist on Spotify instead.";
}

window.onSpotifyIframeApiReady = function (iframeApi) {
  const playlistWidth = Math.max(280, Math.floor(spotifyFrameContainer.getBoundingClientRect().width));
  iframeApi.createController(spotifyMount, {
    uri: "spotify:playlist:6o1tvoCLypSz84FFiHWyO1",
    width: playlistWidth,
    height: 352
  }, function (controller) {
    spotifyLoading?.remove();

    controller.addListener("playback_started", function () {
      spotifyIsPlaying = true;
      sendListenerActivity(true);
    });
    controller.addListener("playback_update", function (event) {
      spotifyIsPlaying = !event.data.isPaused && !event.data.isBuffering;
      sendListenerActivity(spotifyIsPlaying);
    });

    const resizeSpotifyFrame = function () {
      const iframe = spotifyFrameContainer.querySelector("iframe");
      if (iframe) iframe.style.width = "100%";
    };
    resizeSpotifyFrame();
    window.addEventListener("resize", resizeSpotifyFrame);
  });
};

updateBackgroundScene();
window.setInterval(updateBackgroundScene, 60000);
updateIndiaTime();
window.setInterval(updateIndiaTime, 30000);
connectListenerCounter();

window.addEventListener("pagehide", function () {
  listenerPageIsLeaving = true;
  spotifyIsPlaying = false;
  sendListenerActivity(false);
  if (listenerReconnectTimer !== null) window.clearTimeout(listenerReconnectTimer);
  if (listenerPingTimer !== null) window.clearInterval(listenerPingTimer);
  if (listenerSocket && listenerSocket.readyState < WebSocket.CLOSING) {
    listenerSocket.close(1000, "Page closed");
  }
});

window.addEventListener("pageshow", function () {
  if (!listenerPageIsLeaving) return;
  listenerPageIsLeaving = false;
  connectListenerCounter();
});

const spotifyApiScript = document.createElement("script");
spotifyApiScript.src = "https://open.spotify.com/embed/iframe-api/v1";
spotifyApiScript.async = true;
spotifyApiScript.onerror = showSpotifyFallback;
document.head.appendChild(spotifyApiScript);
