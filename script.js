/* =========================================================
   SAREGAMA CARAVAN
   RAINY NIGHT MUSIC PLAYER
========================================================= */


/* =========================================================
   SONG LIST
========================================================= */

const songs = [

  {
    title: "Munjane Manjalli",
    artist: "Raghu Dixit",
    file: "songs/Munjaane-Manjalli.mp3",
    cover: "covers/munjane-manjalli.jpg"
  },

  {
    title: "Anthu Inthu",
    artist: "Udit Narayan, K. S. Chitra",
    file: "songs/Anthu-Inthu-Video-Song-Milana-Power-Star-Puneeth-Rajkumar-Parvathi-Menon-Manomurthy.mp3",
    cover: "covers/anthu-inthu.jpg"
  },

  {
    title: "Baa Nodu Gelathi",
    artist: "Sonu Nigam",
    file: "songs/Baa-Nodu-Gelathi.mp3",
    cover: "covers/baa-nodu-gelathi.jpg"
  },

  {
    title: "Baanu Kempadanthe",
    artist: "Sunitha Goparaju",
    file: "songs/Baanu-Kempadanthe.mp3",
    cover: "covers/baanu-kempadanthe.jpg"
  },

  {
    title: "Adey Bhoomi Adey Bhanu",
    artist: "Sonu Nigam, Shreya Ghoshal",
    file: "songs/Ee-Bandhana-Adey-Bhoomi-Adey-Bhanu-HD-Video-Song-Vishnuvardan-Jayaprada-Manomurthy.mp3",
    cover: "covers/adey-bhoomi-adey-bhanu.jpg"
  },

  {
    title: "Ee Sanje Yakagide",
    artist: "Sonu Nigam",
    file: "songs/Ee-Sanje-Yakagide.mp3",
    cover: "covers/ee-sanje-yakagide.jpg"
  },

  {
    title: "Haage Summane",
    artist: "Sonu Nigam",
    file: "songs/Haage-Summane-Title-Track-HD-Video-Song-Kiran-Suhasi-Preetham-Gubbi-Jayant-Kaikini.mp3",
    cover: "covers/haage-summane.jpg"
  },

  {
    title: "Maleyali Jotheyali",
    artist: "Sonu Nigam",
    file: "songs/Maleyali-Jotheyali.mp3",
    cover: "covers/maleyali-jotheyali.jpg"
  },

  {
    title: "Midiva Ninna",
    artist: "Sonu Nigam, Shreya Ghoshal",
    file: "songs/Midiva-Ninna.mp3",
    cover: "covers/midiva-ninna.jpg"
  },

  {
    title: "Male Baruvaga Haagide",
    artist: "Shreya Ghoshal",
    file: "songs/Moggina-Manasu-Male-Baruva-Haagide-Yash-Radhika-Pandith-Shreya-Ghoshal-Manomurthy.mp3",
    cover: "covers/male-baruvaga-haagide.jpg"
  },

  {
    title: "Moggina Manasali",
    artist: "Shreya Ghoshal",
    file: "songs/Moggina-Manasu-Moggina-Manasali-Yash-Radhika-Pandith-Shreya-Goshal-Kannada-Songs.mp3",
    cover: "covers/moggina-manasali.jpg"
  },

  {
    title: "Nee Sanihake Bandare",
    artist: "Sonu Nigam",
    file: "songs/Nee-Sanihake-Bandare.mp3",
    cover: "covers/nee-sanihake-bandare.jpg"
  },

  {
    title: "Ninnindale",
    artist: "Sonu Nigam",
    file: "songs/Ninnindale.mp3",
    cover: "covers/ninnindale.jpg"
  },

  {
    title: "Premakke Kannilla",
    artist: "Pancham Jeeva, Shreya Sundar Iyer",
    file: "songs/Premakke Kannilla - NaaSongs.mp3",
    cover: "covers/premakke-kannilla.jpg"
  },

  {
    title: "Yaava Seemeya Mayagaathiye",
    artist: "Sonu Nigam",
    file: "songs/Yaava Seemeya Mayagaathiye - NaaSongs.mp3",
    cover: "covers/yaava-seemeya-mayagaathiye.jpg"
  },

  {
    title: "Yenu Helabeku",
    artist: "Sonu Nigam",
    file: "songs/Yenu-Helabeku.mp3",
    cover: "covers/yenu-helabeku.jpg"
  }

];


/* =========================================================
   STATE
========================================================= */

let currentSongIndex = 0;

let isShuffled = false;


/* =========================================================
   AUDIO
========================================================= */

const audio = new Audio();

audio.preload = "metadata";


/* =========================================================
   ELEMENTS
========================================================= */

const player =
  document.getElementById("player");

const albumImage =
  document.getElementById("albumImage");

const songTitle =
  document.getElementById("songTitle");

const artistName =
  document.getElementById("artistName");

const playButton =
  document.getElementById("playButton");

const playIcon =
  document.getElementById("playIcon");

const nextButton =
  document.getElementById("nextButton");

const previousButton =
  document.getElementById("previousButton");

const shuffleButton =
  document.getElementById("shuffleButton");

const playlistButton =
  document.getElementById("playlistButton");

const playlistPanel =
  document.getElementById("playlistPanel");

const closePlaylist =
  document.getElementById("closePlaylist");

const progress =
  document.getElementById("progress");

const progressFill =
  document.getElementById("progressFill");

const currentTimeElement =
  document.getElementById("currentTime");

const durationElement =
  document.getElementById("duration");

const indiaTime =
  document.getElementById("indiaTime");


/* =========================================================
   LOAD SONG
========================================================= */

function loadSong(index) {

  if (!songs[index]) {
    return;
  }


  const song =
    songs[index];


  audio.pause();


  audio.src =
    encodeURI(song.file);


  audio.load();


  songTitle.textContent =
    song.title;


  artistName.textContent =
    song.artist;


  albumImage.src =
    encodeURI(song.cover);


  progressFill.style.width =
    "0%";


  currentTimeElement.textContent =
    "0:00";


  durationElement.textContent =
    "--:--";


  setPlayIcon(false);


  updatePlaylistHighlight();

}


/* =========================================================
   PLAY ICON
========================================================= */

function setPlayIcon(isPlaying) {

  if (isPlaying) {

    playIcon.className =
      "icon-pause";

  } else {

    playIcon.className =
      "icon-play";

  }

}


/* =========================================================
   PLAY
========================================================= */

function playSong() {

  audio.play()
    .then(function () {

      player.classList.add(
        "playing"
      );

      setPlayIcon(true);

      playButton.setAttribute(
        "aria-label",
        "Pause"
      );

    })

    .catch(function (error) {

      console.error(
        "Audio playback failed:",
        error
      );

      console.error(
        "File being played:",
        audio.src
      );

    });

}


/* =========================================================
   PAUSE
========================================================= */

function pauseSong() {

  audio.pause();

  player.classList.remove(
    "playing"
  );

  setPlayIcon(false);

  playButton.setAttribute(
    "aria-label",
    "Play"
  );

}


/* =========================================================
   PLAY / PAUSE
========================================================= */

playButton.addEventListener(
  "click",
  function () {

    if (audio.paused) {

      playSong();

    } else {

      pauseSong();

    }

  }
);


/* =========================================================
   NEXT INDEX
========================================================= */

function getNextIndex() {

  /* NORMAL MODE */

  if (!isShuffled) {

    return (
      (currentSongIndex + 1)
      %
      songs.length
    );

  }


  /* SHUFFLE MODE */

  let randomIndex;


  do {

    randomIndex =
      Math.floor(
        Math.random() *
        songs.length
      );

  } while (
    songs.length > 1 &&
    randomIndex === currentSongIndex
  );


  return randomIndex;

}


/* =========================================================
   NEXT SONG
========================================================= */

function nextSong() {

  currentSongIndex =
    getNextIndex();


  loadSong(
    currentSongIndex
  );


  playSong();

}


nextButton.addEventListener(
  "click",
  nextSong
);


/* =========================================================
   PREVIOUS SONG
========================================================= */

function previousSong() {

  currentSongIndex--;


  if (
    currentSongIndex < 0
  ) {

    currentSongIndex =
      songs.length - 1;

  }


  loadSong(
    currentSongIndex
  );


  playSong();

}


previousButton.addEventListener(
  "click",
  previousSong
);


/* =========================================================
   SHUFFLE
========================================================= */

shuffleButton.addEventListener(
  "click",
  function () {

    isShuffled =
      !isShuffled;


    shuffleButton.classList.toggle(
      "active",
      isShuffled
    );


    if (isShuffled) {

      shuffleButton.setAttribute(
        "title",
        "Shuffle ON"
      );

      shuffleButton.setAttribute(
        "aria-label",
        "Shuffle ON"
      );

    } else {

      shuffleButton.setAttribute(
        "title",
        "Shuffle OFF"
      );

      shuffleButton.setAttribute(
        "aria-label",
        "Shuffle OFF"
      );

    }

  }
);


/* =========================================================
   AUDIO EVENTS
========================================================= */

audio.addEventListener(
  "play",
  function () {

    player.classList.add(
      "playing"
    );

    setPlayIcon(true);

  }
);


audio.addEventListener(
  "pause",
  function () {

    player.classList.remove(
      "playing"
    );

    setPlayIcon(false);

  }
);


/* =========================================================
   AUTOMATIC NEXT SONG
========================================================= */

audio.addEventListener(
  "ended",
  function () {

    nextSong();

  }
);


/* =========================================================
   AUDIO ERROR
========================================================= */

audio.addEventListener(
  "error",
  function () {

    console.error(
      "Could not load audio:"
    );

    console.error(
      audio.src
    );

  }
);


/* =========================================================
   METADATA
========================================================= */

audio.addEventListener(
  "loadedmetadata",
  function () {

    if (
      Number.isFinite(
        audio.duration
      )
    ) {

      durationElement.textContent =
        formatTime(
          audio.duration
        );

    }

  }
);


/* =========================================================
   PROGRESS
========================================================= */

audio.addEventListener(
  "timeupdate",
  function () {

    if (
      !audio.duration ||
      !Number.isFinite(
        audio.duration
      )
    ) {

      return;

    }


    const percentage =
      (
        audio.currentTime /
        audio.duration
      ) * 100;


    progressFill.style.width =
      percentage + "%";


    currentTimeElement.textContent =
      formatTime(
        audio.currentTime
      );

  }
);


/* =========================================================
   FORMAT TIME
========================================================= */

function formatTime(seconds) {

  if (
    !Number.isFinite(seconds)
  ) {

    return "0:00";

  }


  const minutes =
    Math.floor(
      seconds / 60
    );


  const remaining =
    Math.floor(
      seconds % 60
    );


  return (
    minutes +
    ":" +
    String(
      remaining
    ).padStart(2, "0")
  );

}


/* =========================================================
   CLICK PROGRESS BAR
========================================================= */

progress.addEventListener(
  "click",
  function (event) {

    if (
      !audio.duration ||
      !Number.isFinite(
        audio.duration
      )
    ) {

      return;

    }


    const rect =
      progress.getBoundingClientRect();


    const position =
      event.clientX -
      rect.left;


    const percentage =
      position /
      rect.width;


    audio.currentTime =
      percentage *
      audio.duration;

  }
);


/* =========================================================
   INDIA TIME
========================================================= */

function updateIndiaTime() {

  const now =
    new Date();


  const time =
    new Intl.DateTimeFormat(
      "en-IN",
      {
        timeZone:
          "Asia/Kolkata",

        hour:
          "numeric",

        minute:
          "2-digit",

        hour12:
          true
      }
    ).format(now);


  indiaTime.textContent =
    time.toUpperCase();

}


updateIndiaTime();


setInterval(
  updateIndiaTime,
  30000
);


/* =========================================================
   CAPTIONS
========================================================= */

const captions = [

  "ಮಳೆ, ಹಾಡು, ರಾತ್ರಿ... ಅಷ್ಟೇ.",

  "ಮಳೆಯ ಜೊತೆ ಒಂದು ಹಾಡು ಕೇಳೋಣ ☔",

  "ಇವತ್ತು ಹೊರಗೆ ಹೋಗೋ mood ಇಲ್ಲ.",

  "ಒಂದು ಹಾಡು ಮುಗಿಯಲಿ... ಆಮೇಲೆ ನೋಡೋಣ.",

  "Rain outside. Music inside.",

  "ಕಿಟಕಿ, ಮಳೆ, ಹಾಡು — perfect.",

  "ಇನ್ನೊಂದು ಹಾಡು... ಪಕ್ಕಾ ಕೊನೆಯದು.",

  "ಮಳೆ ಬರ್ತಿದೆ. Playlist ಕೂಡ ready.",

  "ಕೆಲವು ರಾತ್ರಿಗಳು ಹಾಡುಗಳಿಗಾಗಿಯೇ.",

  "Lights low. Volume up."

];


let captionIndex = 0;


function changeCaption() {

  const caption =
    document.getElementById(
      "caption"
    );


  caption.style.opacity =
    "0";


  setTimeout(
    function () {

      captionIndex++;


      if (
        captionIndex >=
        captions.length
      ) {

        captionIndex = 0;

      }


      caption.textContent =
        captions[captionIndex];


      caption.style.opacity =
        "0.78";

    },
    350
  );

}


setInterval(
  changeCaption,
  6000
);


/* =========================================================
   PLAYLIST
========================================================= */

function createPlaylist() {

  const frame =
    document.querySelector(
      ".playlist-frame"
    );


  frame.innerHTML =
    "";


  songs.forEach(
    function (song, index) {

      const item =
        document.createElement(
          "button"
        );


      item.type =
        "button";


      item.className =
        "local-song";


      item.innerHTML = `

        <span class="local-song-number">
          ${index + 1}
        </span>

        <span class="playlist-cover">

          <img
            src="${encodeURI(song.cover)}"
            alt="${song.title}"
          >

        </span>

        <span class="local-song-info">

          <strong>
            ${song.title}
          </strong>

          <small>
            ${song.artist}
          </small>

        </span>

        <span class="local-song-play">
          ▶
        </span>

      `;


      item.addEventListener(
        "click",
        function () {

          currentSongIndex =
            index;


          loadSong(
            currentSongIndex
          );


          playSong();


          playlistPanel.classList.remove(
            "open"
          );

        }
      );


      frame.appendChild(
        item
      );

    }
  );


  updatePlaylistHighlight();

}


/* =========================================================
   PLAYLIST HIGHLIGHT
========================================================= */

function updatePlaylistHighlight() {

  const items =
    document.querySelectorAll(
      ".local-song"
    );


  items.forEach(
    function (item, index) {

      if (
        index ===
        currentSongIndex
      ) {

        item.style.background =
          "rgba(217,150,82,0.16)";

      } else {

        item.style.background =
          "rgba(255,255,255,0.045)";

      }

    }
  );

}


/* =========================================================
   OPEN PLAYLIST
========================================================= */

playlistButton.addEventListener(
  "click",
  function () {

    playlistPanel.classList.add(
      "open"
    );

  }
);


/* =========================================================
   CLOSE PLAYLIST
========================================================= */

closePlaylist.addEventListener(
  "click",
  function () {

    playlistPanel.classList.remove(
      "open"
    );

  }
);


/* =========================================================
   ESCAPE
========================================================= */

document.addEventListener(
  "keydown",
  function (event) {

    if (
      event.key === "Escape"
    ) {

      playlistPanel.classList.remove(
        "open"
      );

    }

  }
);


/* =========================================================
   INITIALIZE
========================================================= */

loadSong(0);

createPlaylist();

