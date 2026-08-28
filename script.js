/* ============================================================
   5 YEARS OF US — LOVE ANNIVERSARY
   Akash ❤️ Cutipiee
   ============================================================ */

"use strict";


/* ============================================================
   WAIT FOR PAGE
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ==========================================================
     GET ELEMENTS
     ========================================================== */

  const envelopeScreen =
    document.getElementById("envelopeScreen");

  const envelope =
    document.getElementById("envelope");

  const waxSeal =
    document.getElementById("waxSeal");

  const mainContent =
    document.getElementById("mainContent");

  const musicToggle =
    document.getElementById("musicToggle");

  const bgMusic =
    document.getElementById("bgMusic");

  const timeline =
    document.getElementById("timeline");

  const gallery =
    document.getElementById("gallery");

  const letterText =
    document.getElementById("letterText");

  const letterFrom =
    document.getElementById("letterFrom");

  const heroName =
    document.getElementById("heroName");

  const peekName =
    document.getElementById("peekName");

  const footerName =
    document.getElementById("footerName");

  const heroMessage =
    document.getElementById("heroMessage");

  const cakeStatus =
    document.getElementById("cakeStatus");

  const cdDays =
    document.getElementById("cdDays");

  const cdHours =
    document.getElementById("cdHours");

  const cdMins =
    document.getElementById("cdMins");

  const cdSecs =
    document.getElementById("cdSecs");

  const lightbox =
    document.getElementById("lightbox");

  const lightboxClose =
    document.getElementById("lightboxClose");

  const lightboxPhoto =
    document.getElementById("lightboxPhoto");

  const lightboxCaption =
    document.getElementById("lightboxCaption");

  const firefliesCanvas =
    document.getElementById("fireflies");


  /* ==========================================================
     CHECK CONFIG
     ========================================================== */

  if (typeof CONFIG === "undefined") {

    console.error(
      "CONFIG is not defined. Please check config.js."
    );

    return;
  }


  /* ==========================================================
     APPLY PERSONAL INFORMATION
     ========================================================== */

  if (heroName) {
    heroName.textContent =
      CONFIG.recipientName;
  }


  if (peekName) {
    peekName.textContent =
      CONFIG.recipientName;
  }


  if (footerName) {
    footerName.textContent =
      CONFIG.recipientName;
  }


  if (heroMessage) {
    heroMessage.textContent =
      CONFIG.heroMessage;
  }


  if (letterFrom) {
    letterFrom.textContent =
      CONFIG.senderName;
  }


  if (letterText) {
    letterText.textContent =
      CONFIG.letterText;
  }


  /* ==========================================================
     OPEN ENVELOPE
     ========================================================== */

  let envelopeOpened = false;


  function openEnvelope() {

    if (envelopeOpened) {
      return;
    }

    envelopeOpened = true;


    if (envelope) {
      envelope.classList.add("opening");
    }


    setTimeout(() => {

      if (envelopeScreen) {
        envelopeScreen.classList.add("hidden");
      }


      if (mainContent) {
        mainContent.setAttribute(
          "aria-hidden",
          "false"
        );
      }


      document.body.style.overflowY =
        "auto";


      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });


      startMusic();

    }, 850);

  }


  if (waxSeal) {
    waxSeal.addEventListener(
      "click",
      openEnvelope
    );
  }


  if (envelope) {
    envelope.addEventListener(
      "click",
      (event) => {

        if (
          event.target === waxSeal ||
          waxSeal?.contains(event.target)
        ) {
          return;
        }

        openEnvelope();

      }
    );
  }


  /* ==========================================================
     MUSIC
     ========================================================== */

  let musicPlaying = false;


  if (bgMusic && CONFIG.musicSrc) {

    bgMusic.src =
      CONFIG.musicSrc;

  }


  async function startMusic() {

    if (!bgMusic) {
      return;
    }


    try {

      await bgMusic.play();

      musicPlaying = true;

      updateMusicButton();

    } catch (error) {

      console.log(
        "Music could not autoplay. User can start it manually."
      );

    }

  }


  async function toggleMusic() {

    if (!bgMusic) {
      return;
    }


    if (musicPlaying) {

      bgMusic.pause();

      musicPlaying = false;

    } else {

      try {

        await bgMusic.play();

        musicPlaying = true;

      } catch (error) {

        console.log(
          "Unable to play music."
        );

      }

    }


    updateMusicButton();

  }


  function updateMusicButton() {

    if (!musicToggle) {
      return;
    }


    musicToggle.setAttribute(
      "aria-pressed",
      String(musicPlaying)
    );


    const label =
      musicToggle.querySelector(
        ".music-label"
      );


    if (label) {

      label.textContent =
        musicPlaying
          ? "playing"
          : "music";

    }

  }


  if (musicToggle) {

    musicToggle.addEventListener(
      "click",
      toggleMusic
    );

  }


  /* ==========================================================
     TIMELINE
     ========================================================== */

  function createTimeline() {

    if (!timeline) {
      return;
    }


    timeline.innerHTML = "";


    if (
      !Array.isArray(
        CONFIG.timeline
      )
    ) {
      return;
    }


    CONFIG.timeline.forEach(
      (item) => {

        const timelineItem =
          document.createElement("article");

        timelineItem.className =
          "timeline-item";


        const date =
          document.createElement("p");

        date.className =
          "timeline-date";

        date.textContent =
          item.date || "";


        const title =
          document.createElement("h3");

        title.className =
          "timeline-title";

        title.textContent =
          item.title || "";


        const text =
          document.createElement("p");

        text.className =
          "timeline-text";

        text.textContent =
          item.text || "";


        timelineItem.appendChild(
          date
        );

        timelineItem.appendChild(
          title
        );

        timelineItem.appendChild(
          text
        );


        timeline.appendChild(
          timelineItem
        );

      }
    );


    setupTimelineObserver();

  }


  /* ==========================================================
     TIMELINE ANIMATION
     ========================================================== */

  function setupTimelineObserver() {

    const items =
      document.querySelectorAll(
        ".timeline-item"
      );


    if (
      !("IntersectionObserver" in window)
    ) {

      items.forEach(
        (item) => {
          item.classList.add(
            "in-view"
          );
        }
      );

      return;
    }


    const observer =
      new IntersectionObserver(
        (entries, obs) => {

          entries.forEach(
            (entry) => {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "in-view"
                );

                obs.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.15
        }
      );


    items.forEach(
      (item) => {
        observer.observe(item);
      }
    );

  }


  createTimeline();



  /* ==========================================================
     PHOTO GALLERY
     ========================================================== */

  function createGallery() {

    if (!gallery) {
      return;
    }


    gallery.innerHTML = "";


    if (
      !Array.isArray(
        CONFIG.photos
      )
    ) {
      return;
    }


    CONFIG.photos.forEach(
      (photo, index) => {

        const polaroid =
          document.createElement("div");

        polaroid.className =
          "polaroid";


        const tiltValues =
          [
            "-2deg",
            "1.5deg",
            "-1deg",
            "2deg",
            "-1.5deg",
            "1deg"
          ];


        polaroid.style.setProperty(
          "--tilt",
          tiltValues[
            index % tiltValues.length
          ]
        );


        const photoContainer =
          document.createElement("div");

        photoContainer.className =
          "polaroid-photo";


        const image =
          document.createElement("img");

        image.src =
          photo.src;

        image.alt =
          photo.caption ||
          `Memory ${index + 1}`;

        image.loading =
          "lazy";


        image.addEventListener(
          "error",
          () => {

            photoContainer.innerHTML =
              "❤️";

            photoContainer.style.fontSize =
              "35px";

          }
        );


        photoContainer.appendChild(
          image
        );


        const caption =
          document.createElement("p");

        caption.className =
          "polaroid-caption";

        caption.textContent =
          photo.caption || "";


        polaroid.appendChild(
          photoContainer
        );

        polaroid.appendChild(
          caption
        );


        polaroid.addEventListener(
          "click",
          () => {

            openLightbox(
              photo.src,
              photo.caption
            );

          }
        );


        gallery.appendChild(
          polaroid
        );

      }
    );

  }


  createGallery();



  /* ==========================================================
     LIGHTBOX
     ========================================================== */

  function openLightbox(
    imageSrc,
    caption
  ) {

    if (!lightbox) {
      return;
    }


    if (lightboxPhoto) {

      lightboxPhoto.innerHTML = "";


      const image =
        document.createElement("img");

      image.src =
        imageSrc;

      image.alt =
        caption || "Our memory";


      lightboxPhoto.appendChild(
        image
      );

    }


    if (lightboxCaption) {

      lightboxCaption.textContent =
        caption || "";

    }


    lightbox.classList.add(
      "open"
    );


    document.body.style.overflow =
      "hidden";

  }


  function closeLightbox() {

    if (!lightbox) {
      return;
    }


    lightbox.classList.remove(
      "open"
    );


    document.body.style.overflowY =
      "auto";

  }


  if (lightboxClose) {

    lightboxClose.addEventListener(
      "click",
      closeLightbox
    );

  }


  if (lightbox) {

    lightbox.addEventListener(
      "click",
      (event) => {

        if (
          event.target === lightbox
        ) {

          closeLightbox();

        }

      }
    );

  }


  document.addEventListener(
    "keydown",
    (event) => {

      if (
        event.key === "Escape"
      ) {

        closeLightbox();

      }

    }
  );



  /* ==========================================================
     FIVE CANDLES
     ========================================================== */

  const candles =
    document.querySelectorAll(
      ".candle"
    );


  let candlesRemaining =
    candles.length;


  function updateCakeStatus() {

    if (!cakeStatus) {
      return;
    }


    if (
      candlesRemaining > 0
    ) {

      cakeStatus.textContent =
        `${candlesRemaining} ${
          candlesRemaining === 1
            ? "candle"
            : "candles"
        } left ❤️`;

    } else {

      cakeStatus.textContent =
        "Wish made! Five years of love and many more to come. ❤️";

    }

  }


  function extinguishCandle(
    candle
  ) {

    if (!candle) {
      return;
    }


    if (
      candle.dataset.lit !== "true"
    ) {
      return;
    }


    candle.dataset.lit =
      "false";


    candlesRemaining =
      Math.max(
        0,
        candlesRemaining - 1
      );


    updateCakeStatus();


    if (
      candlesRemaining === 0
    ) {

      celebrate();

    }

  }


  candles.forEach(
    (candle) => {

      candle.dataset.lit =
        "true";


      candle.addEventListener(
        "click",
        () => {

          extinguishCandle(
            candle
          );

        }
      );

    }
  );


  updateCakeStatus();



  /* ==========================================================
     MICROPHONE BLOW DETECTION
     ========================================================== */

  let audioContext = null;

  let analyser = null;

  let microphoneSource = null;

  let microphoneStream = null;

  let microphoneStarted = false;


  async function startBlowDetection() {

    if (microphoneStarted) {
      return;
    }


    if (
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      return;
    }


    try {

      microphoneStream =
        await navigator.mediaDevices.getUserMedia(
          {
            audio: true
          }
        );


      audioContext =
        new (
          window.AudioContext ||
          window.webkitAudioContext
        )();


      analyser =
        audioContext.createAnalyser();


      analyser.fftSize =
        1024;


      microphoneSource =
        audioContext.createMediaStreamSource(
          microphoneStream
        );


      microphoneSource.connect(
        analyser
      );


      microphoneStarted =
        true;


      detectBlow();

    } catch (error) {

      console.log(
        "Microphone access was not available."
      );

    }

  }


  function detectBlow() {

    if (
      !analyser ||
      candlesRemaining === 0
    ) {
      return;
    }


    const data =
      new Uint8Array(
        analyser.fftSize
      );


    analyser.getByteTimeDomainData(
      data
    );


    let sum = 0;


    for (
      let i = 0;
      i < data.length;
      i++
    ) {

      const value =
        (data[i] - 128) / 128;

      sum +=
        value * value;

    }


    const volume =
      Math.sqrt(
        sum / data.length
      );


    if (volume > 0.16) {

      const litCandle =
        Array.from(candles)
          .find(
            (candle) =>
              candle.dataset.lit === "true"
          );


      if (litCandle) {

        extinguishCandle(
          litCandle
        );

      }

    }


    requestAnimationFrame(
      detectBlow
    );

  }


  /*
     Try microphone access after the user
     interacts with the page.
  */

  document.addEventListener(
    "click",
    () => {

      if (
        candlesRemaining > 0
      ) {

        startBlowDetection();

      }

    },
    {
      once: true
    }
  );



  /* ==========================================================
     CELEBRATION
     ========================================================== */

  let celebrationStarted =
    false;


  function celebrate() {

    if (celebrationStarted) {
      return;
    }


    celebrationStarted =
      true;


    createConfetti(
      100
    );


    setTimeout(
      () => {

        createConfetti(
          80
        );

      },
      500
    );

  }


  function createConfetti(
    amount
  ) {

    for (
      let i = 0;
      i < amount;
      i++
    ) {

      const piece =
        document.createElement(
          "div"
        );


      piece.className =
        "confetti-piece";


      piece.style.left =
        `${Math.random() * 100}%`;


      piece.style.animationDelay =
        `${Math.random() * 1.5}s`;


      piece.style.transform =
        `rotate(${Math.random() * 360}deg)`;


      document.body.appendChild(
        piece
      );


      setTimeout(
        () => {

          piece.remove();

        },
        5500
      );

    }

  }



  /* ==========================================================
     COUNTDOWN
     ========================================================== */

  function updateCountdown() {

    if (
      !cdDays ||
      !cdHours ||
      !cdMins ||
      !cdSecs
    ) {
      return;
    }


    const target =
      new Date(
        CONFIG.countdownTarget
      );


    if (
      Number.isNaN(
        target.getTime()
      )
    ) {

      cdDays.textContent =
        "00";

      cdHours.textContent =
        "00";

      cdMins.textContent =
        "00";

      cdSecs.textContent =
        "00";

      return;

    }


    const now =
      new Date();


    let difference =
      target.getTime() -
      now.getTime();


    /*
       If the anniversary has passed,
       calculate the next year's anniversary.
    */

    if (
      difference < 0
    ) {

      const nextTarget =
        new Date(target);

      nextTarget.setFullYear(
        nextTarget.getFullYear() + 1
      );


      difference =
        nextTarget.getTime() -
        now.getTime();

    }


    const totalSeconds =
      Math.max(
        0,
        Math.floor(
          difference / 1000
        )
      );


    const days =
      Math.floor(
        totalSeconds / 86400
      );


    const hours =
      Math.floor(
        (totalSeconds % 86400) /
        3600
      );


    const minutes =
      Math.floor(
        (totalSeconds % 3600) /
        60
      );


    const seconds =
      totalSeconds % 60;


    cdDays.textContent =
      String(days).padStart(
        2,
        "0"
      );


    cdHours.textContent =
      String(hours).padStart(
        2,
        "0"
      );


    cdMins.textContent =
      String(minutes).padStart(
        2,
        "0"
      );


    cdSecs.textContent =
      String(seconds).padStart(
        2,
        "0"
      );

  }


  updateCountdown();


  setInterval(
    updateCountdown,
    1000
  );



  /* ==========================================================
     INITIAL PAGE STATE
     ========================================================== */

  document.body.style.overflowY =
    "hidden";


  if (mainContent) {

    mainContent.setAttribute(
      "aria-hidden",
      "true"
    );

  }


  updateMusicButton();


  console.log(
    "❤️ 5 Years of Us website loaded successfully."
  );

});