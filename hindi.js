/* =========================================================
   SONG LIST
========================================================= */

const songs = Array.from({ length: 20 }, function (_, index) {
  const number = String(index + 1).padStart(2, "0");
  return {
    title: `Hindi song ${number}`,
    artist: "Waiting for an offline song upload",
    file: "",
    cover: "mesthri_hindi.jpep.webp",
    duration: 0
  };
});

let currentSongIndex = songs.findIndex(function (song) { return Boolean(song.file); });
let isShuffled = false;
let shuffleOrder = [];
let shufflePosition = -1;

const audio = new Audio();
audio.preload = "metadata";

const player = document.getElementById("player");
const albumImage = document.getElementById("albumImage");
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const playButton = document.getElementById("playButton");
const playIcon = document.getElementById("playIcon");
const nextButton = document.getElementById("nextButton");
const previousButton = document.getElementById("previousButton");
const shuffleButton = document.getElementById("shuffleButton");
const playlistButton = document.getElementById("playlistButton");
const playlistPanel = document.getElementById("playlistPanel");
const closePlaylist = document.getElementById("closePlaylist");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const currentTimeElement = document.getElementById("currentTime");
const durationElement = document.getElementById("duration");
const indiaTime = document.getElementById("indiaTime");


/* =========================================================
   SONG LOADING AND PLAYBACK
========================================================= */

function updateMediaSessionMetadata(song) {
  if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;

  navigator.mediaSession.metadata = new MediaMetadata({
    title: song.title,
    artist: song.artist || "Hindi Playlist",
    album: "Hindi Playlist",
    artwork: [{
      src: new URL(song.cover, document.baseURI).href
    }]
  });
}

function updateMediaSessionPlaybackState(state) {
  if ("mediaSession" in navigator) {
    navigator.mediaSession.playbackState = state;
  }
}

function loadSong(index, preserveShuffleOrder = false) {
  const song = songs[index];
  if (!song || !song.file) return;

  if (isShuffled && !preserveShuffleOrder) {
    resetShuffleOrder(index);
  }

  currentSongIndex = index;
  audio.pause();
  audio.src = encodeURI(song.file);
  audio.load();

  songTitle.textContent = song.title;
  artistName.textContent = song.artist;
  albumImage.src = encodeURI(song.cover || "mesthri_hindi.jpep.webp");
  albumImage.alt = `${song.title} cover`;
  progressFill.style.width = "0%";
  currentTimeElement.textContent = "0:00";
  durationElement.textContent = "--:--";

  updatePlaylistHighlight();
  updateMediaSessionMetadata(song);
}

function playSong() {
  if (!songs[currentSongIndex]?.file) return;
  audio.play().catch(function (error) {
    console.error("Audio playback failed:", error);
    console.error("File being played:", audio.src);
  });
}

function stopSong() {
  audio.pause();
  audio.currentTime = 0;
  progressFill.style.width = "0%";
  currentTimeElement.textContent = "0:00";
}

function updatePlayButton(isPlaying) {
  const label = isPlaying ? "Stop" : "Play";
  playIcon.className = isPlaying ? "icon-stop" : "icon-play";
  playButton.setAttribute("aria-label", label);
  playButton.title = label;
}

playButton.addEventListener("click", function () {
  if (audio.paused) {
    playSong();
  } else {
    stopSong();
  }
});

audio.addEventListener("play", function () {
  updateMediaSessionPlaybackState("playing");
  player.classList.add("playing");
  updatePlayButton(true);
});

audio.addEventListener("pause", function () {
  updateMediaSessionPlaybackState("paused");
  player.classList.remove("playing");
  updatePlayButton(false);
});

audio.addEventListener("ended", nextSong);

audio.addEventListener("error", function () {
  console.error("Could not load audio:", audio.src);
});

audio.addEventListener("loadedmetadata", function () {
  if (Number.isFinite(audio.duration)) {
    durationElement.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener("timeupdate", function () {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

  const percentage = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = `${percentage}%`;
  currentTimeElement.textContent = formatTime(audio.currentTime);
});


/* =========================================================
   PREVIOUS, NEXT, AND SHUFFLE
========================================================= */

function getPlayableIndexes() {
  return songs.reduce(function (indexes, song, index) {
    if (song.file) indexes.push(index);
    return indexes;
  }, []);
}

function resetShuffleOrder(startIndex = currentSongIndex) {
  const playableIndexes = getPlayableIndexes();
  if (!playableIndexes.length) {
    shuffleOrder = [];
    shufflePosition = -1;
    return;
  }

  const firstIndex = playableIndexes.includes(startIndex) ? startIndex : playableIndexes[0];
  const upcomingIndexes = playableIndexes.filter(function (index) { return index !== firstIndex; });
  for (let index = upcomingIndexes.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [upcomingIndexes[index], upcomingIndexes[randomIndex]] = [upcomingIndexes[randomIndex], upcomingIndexes[index]];
  }
  shuffleOrder = [firstIndex, ...upcomingIndexes];
  shufflePosition = 0;
}

function getNextIndex() {
  const playableIndexes = getPlayableIndexes();
  if (!playableIndexes.length) return -1;
  if (!isShuffled || playableIndexes.length < 2) {
    const currentPosition = playableIndexes.indexOf(currentSongIndex);
    return playableIndexes[(currentPosition + 1 + playableIndexes.length) % playableIndexes.length];
  }

  if (
    shuffleOrder.length !== playableIndexes.length ||
    shufflePosition < 0 ||
    shuffleOrder[shufflePosition] !== currentSongIndex
  ) {
    resetShuffleOrder(currentSongIndex);
  }
  if (shufflePosition >= shuffleOrder.length - 1) resetShuffleOrder(currentSongIndex);
  shufflePosition += 1;
  return shuffleOrder[shufflePosition];
}

function nextSong() {
  const nextIndex = getNextIndex();
  if (nextIndex < 0) return;
  loadSong(nextIndex, true);
  playSong();
}

function previousSong() {
  const playableIndexes = getPlayableIndexes();
  if (!playableIndexes.length) return;

  if (isShuffled) {
    if (shufflePosition > 0) {
      shufflePosition -= 1;
      loadSong(shuffleOrder[shufflePosition], true);
    } else {
      audio.currentTime = 0;
      progressFill.style.width = "0%";
      currentTimeElement.textContent = "0:00";
    }
    playSong();
    return;
  }

  const currentPosition = playableIndexes.indexOf(currentSongIndex);
  const previousPosition = (Math.max(currentPosition, 0) - 1 + playableIndexes.length) % playableIndexes.length;
  loadSong(playableIndexes[previousPosition]);
  playSong();
}

nextButton.addEventListener("click", nextSong);
previousButton.addEventListener("click", previousSong);

function setMediaSessionAction(action, handler) {
  if (!("mediaSession" in navigator) || typeof navigator.mediaSession.setActionHandler !== "function") return;

  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch (error) {
    // Some browsers expose Media Session without supporting every action.
  }
}

setMediaSessionAction("play", playSong);
setMediaSessionAction("pause", function () { audio.pause(); });
setMediaSessionAction("previoustrack", previousSong);
setMediaSessionAction("nexttrack", nextSong);

shuffleButton.addEventListener("click", function () {
  if (!getPlayableIndexes().length) return;
  const wasPlaying = !audio.paused;
  isShuffled = !isShuffled;

  if (isShuffled) {
    resetShuffleOrder(currentSongIndex);
    if (songs.length > 1) {
      const shuffledIndex = getNextIndex();
      loadSong(shuffledIndex, true);
      if (wasPlaying) playSong();
    }
  } else {
    shuffleOrder = [];
    shufflePosition = -1;
  }

  shuffleButton.classList.toggle("active", isShuffled);
  const shuffleLabel = isShuffled ? "Shuffle on" : "Shuffle off";
  shuffleButton.title = shuffleLabel;
  shuffleButton.setAttribute("aria-label", shuffleLabel);
  shuffleButton.setAttribute("aria-pressed", String(isShuffled));
});


/* =========================================================
   SEEK BAR AND TIME DISPLAY
========================================================= */

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

progress.addEventListener("click", function (event) {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;

  const rect = progress.getBoundingClientRect();
  const fraction = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
  audio.currentTime = fraction * audio.duration;
});


/* =========================================================
   INDIA TIME
========================================================= */

function updateIndiaTime() {
  const time = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(new Date());

  indiaTime.textContent = time.toUpperCase();
}

updateIndiaTime();
setInterval(updateIndiaTime, 30000);


/* =========================================================
   PLAYLIST PANEL
========================================================= */

function createPlaylist() {
  const frame = document.querySelector(".playlist-frame");
  frame.replaceChildren();

  songs.forEach(function (song, index) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = song.file ? "local-song" : "local-song empty-slot";
    item.disabled = !song.file;
    if (!song.file) item.title = "This slot will be ready after an offline song is added";

    const number = document.createElement("span");
    number.className = "local-song-number";
    number.textContent = String(index + 1);

    const cover = document.createElement("span");
    cover.className = "playlist-cover";
    const image = document.createElement("img");
    image.src = encodeURI(song.cover || "mesthri_hindi.jpep.webp");
    image.alt = song.file ? `${song.title} cover` : "Empty Hindi song slot";
    cover.appendChild(image);

    const info = document.createElement("span");
    info.className = "local-song-info";
    const title = document.createElement("strong");
    title.textContent = song.title;
    const artist = document.createElement("small");
    artist.textContent = song.file ? song.artist : "Waiting for offline song upload";
    info.append(title, artist);

    const play = document.createElement("span");
    play.className = "local-song-play";
    play.textContent = song.file ? "▶" : "·";
    play.setAttribute("aria-hidden", "true");

    item.append(number, cover, info, play);
    if (song.file) {
      item.addEventListener("click", function () {
        loadSong(index);
        playSong();
        playlistPanel.classList.remove("open");
      });
    }
    frame.appendChild(item);
  });
  updatePlaylistHighlight();
}

function updatePlaylistHighlight() {
  document.querySelectorAll(".local-song").forEach(function (item, index) {
    item.style.background = index === currentSongIndex
      ? "rgba(217,150,82,0.16)"
      : "rgba(255,255,255,0.045)";
  });
}

playlistButton.addEventListener("click", function () {
  playlistPanel.classList.add("open");
});

closePlaylist.addEventListener("click", function () {
  playlistPanel.classList.remove("open");
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    playlistPanel.classList.remove("open");
  }
});

function formatPlaylistDuration(totalSeconds) {
  const totalMinutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}

function updatePlaylistDuration() {
  const durationLabel = document.getElementById("playlistTotalDuration");
  const playableSongs = songs.filter(function (song) { return Boolean(song.file); });
  const totalSeconds = playableSongs.reduce(function (total, song) {
    return total + (Number(song.duration) || 0);
  }, 0);
  durationLabel.textContent = `${playableSongs.length}/${songs.length} songs · ${formatPlaylistDuration(totalSeconds)}`;
}

function updatePlayableControls() {
  const available = getPlayableIndexes().length > 0;
  [shuffleButton, previousButton, playButton, nextButton].forEach(function (button) {
    button.disabled = !available;
  });
}

function showEmptyPlayer() {
  audio.pause();
  audio.removeAttribute("src");
  audio.load();
  songTitle.textContent = "Hindi songs coming soon";
  artistName.textContent = "Upload offline files to fill the 20 slots";
  albumImage.src = "mesthri_hindi.jpep.webp";
  albumImage.alt = "Hindi playlist background";
  progressFill.style.width = "0%";
  currentTimeElement.textContent = "0:00";
  durationElement.textContent = "0:00";
  player.classList.remove("playing");
  updatePlayButton(false);
  updateMediaSessionPlaybackState("none");
  updatePlaylistHighlight();
}

const listenerStatus = document.getElementById("listenerStatus");
const listenerCountElement = document.getElementById("listenerCount");
let listenerSocket = null;
let listenerReconnectTimer = null;
let listenerPingTimer = null;
let listenerReconnectDelay = 1000;
let listenerLastPongAt = 0;
let listenerPageIsLeaving = false;
let listenerIsActive = false;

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
  listenerIsActive = Boolean(active && !audio.paused);

  if (listenerSocket && listenerSocket.readyState === WebSocket.OPEN) {
    listenerSocket.send(JSON.stringify({
      type: "activity",
      active: listenerIsActive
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
    sendListenerActivity(listenerIsActive && !audio.paused);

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

audio.addEventListener("play", function () {
  sendListenerActivity(true);
});

audio.addEventListener("pause", function () {
  sendListenerActivity(false);
});

audio.addEventListener("error", function () {
  sendListenerActivity(false);
});

window.addEventListener("pagehide", function () {
  listenerPageIsLeaving = true;

  if (listenerReconnectTimer !== null) {
    window.clearTimeout(listenerReconnectTimer);
    listenerReconnectTimer = null;
  }
  if (listenerPingTimer !== null) {
    window.clearInterval(listenerPingTimer);
    listenerPingTimer = null;
  }
  if (listenerSocket && listenerSocket.readyState < WebSocket.CLOSING) {
    listenerSocket.close(1000, "Page closed");
  }
});

window.addEventListener("pageshow", function () {
  if (!listenerPageIsLeaving) return;
  listenerPageIsLeaving = false;
  connectListenerCounter();
});

connectListenerCounter();


updatePlayableControls();
createPlaylist();
updatePlaylistDuration();
if (currentSongIndex >= 0) loadSong(currentSongIndex);
else showEmptyPlayer();
