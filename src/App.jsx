import React, { useEffect, useRef, useState } from "react";

const loveTitle = "I Love you so much, thangoo 🖤🩷";
const endingTitle = "Happy New year My Love🖤🩷";
const loveLetter = [
  "My dear Pondatti, 🖤🩷",
  "",
  "Some days I cannot find the words, so I made you this.",
  "",
  "Thank you for every ordinary day you made better. Keep this little page,",
  "and open it whenever you need reminding.",
  "",
  "Yours, always",
].join("\n");
const personalLetter = [
  "My dear thangoo 🖤🩷",
  "",
  "I really miss you. I miss your face, your presence, and every little thing about you. I miss talking to you, and I wish I could see you in person right now.",
  "",
  "I know I've hurt you a lot, and I'm truly sorry for everything. I sincerely apologize for all the times I've hurt you.",
  "",
  "I will always love you so much. Whether it was yesterday, today, or tomorrow, my love for you will never decrease. It will always remain the same.",
  "",
  "I love you so much, my pondatti 🩷",
  "",
  "This year is going to be ours. We will overcome everything and make it our year together. 🩷",
].join("\n");

const photoColors = ["rose", "blue", "sage", "pink", "amber", "lilac", "sea", "peach", "berry", "mint"];
// Put these files in public/photos; replace a filename here if your extension differs.
const photoFiles = Array.from(
  { length: 10 },
  (_, index) => `/photos/photo-${String(index + 1).padStart(2, "0")}.jpg`,
);
const flowerColors = ["pink", "coral", "blue", "cream", "green", "lavender", "yellow", "orange"];
const bloomFlowers = Array.from({ length: 88 }, (_, index) => {
  const column = index % 11;
  const row = Math.floor(index / 11);

  return {
    left: `${column * 10 - 4}%`,
    top: `${row * 14.3 - 6}%`,
    size: `${76 + ((index * 37) % 120)}px`,
    delay: `${(index % 9) * 32}ms`,
    color: flowerColors[index % flowerColors.length],
  };
});

const backgroundHearts = Array.from({ length: 209 }, (_, index) => index);

function HeartIcon() {
  return (
    <svg aria-hidden="true" className="heart-icon" viewBox="0 0 100 90">
      <path d="M50 88 12.6 53.2C-8.6 33.5 3.2 4 27.1 4c10.2 0 18.1 5.2 22.9 14.3C54.8 9.2 62.7 4 72.9 4c23.9 0 35.7 29.5 14.5 49.2L50 88Z" />
    </svg>
  );
}

function WelcomeScreen({ onOpen, isOpening }) {
  return (
    <main className={`invitation-screen ${isOpening ? "invitation-screen--opening" : ""}`}>
      <div className="invitation-content">
        <button
          aria-label="Tap the heart to open"
          className="heart-button"
          disabled={isOpening}
          onClick={onOpen}
          type="button"
        >
          <HeartIcon />
        </button>
        <h1>Something for you My Love</h1>
        <p>Tap the heart to open</p>
      </div>
    </main>
  );
}

function BloomScreen() {
  return (
    <main aria-label="Flowers blooming" className="bloom-screen">
      <div aria-hidden="true" className="bloom-field">
        {bloomFlowers.map((flower, index) => (
          <span
            className={`bloom-flower bloom-flower--${flower.color}`}
            key={index}
            style={{
              "--flower-left": flower.left,
              "--flower-top": flower.top,
              "--flower-size": flower.size,
              "--flower-delay": flower.delay,
            }}
          >
            {Array.from({ length: 8 }, (_, petalIndex) => (
              <span
                className="bloom-flower__petal"
                key={petalIndex}
                style={{ "--petal-angle": `${petalIndex * 45}deg` }}
              />
            ))}
            <span className="bloom-flower__center" />
          </span>
        ))}
      </div>
    </main>
  );
}

function PhotoCard({ index, photo, onOpen, onMissing }) {
  return (
    <button
      aria-label={`Open photo ${index + 1}`}
      className={`photo-card photo-card--${photoColors[index]}`}
      onClick={() => onOpen(index)}
      type="button"
    >
      {photo ? (
        <img
          alt=""
          className="photo-card__image"
          onError={() => onMissing(index)}
          src={photo}
        />
      ) : (
        <span className="photo-placeholder">
          <span aria-hidden="true">♥</span>
          <small>your photo</small>
        </span>
      )}
    </button>
  );
}

function App() {
  const [phase, setPhase] = useState("welcome");
  const [missingPhotos, setMissingPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [typedTitle, setTypedTitle] = useState("");
  const [typedLetter, setTypedLetter] = useState("");
  const [typedPersonalLetter, setTypedPersonalLetter] = useState("");
  const [typedEnding, setTypedEnding] = useState("");
  const [letterVisible, setLetterVisible] = useState(false);
  const [personalLetterVisible, setPersonalLetterVisible] = useState(false);
  const [endingVisible, setEndingVisible] = useState(false);
  const letterRef = useRef(null);
  const personalLetterRef = useRef(null);
  const endingRef = useRef(null);

  useEffect(() => {
    if (phase === "opening") {
      const timer = window.setTimeout(() => setPhase("bloom"), 420);
      return () => window.clearTimeout(timer);
    }

    if (phase === "bloom") {
      const timer = window.setTimeout(() => setPhase("page"), 2800);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [phase]);

  useEffect(() => {
    if (phase !== "page") return undefined;

    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedTitle(loveTitle.slice(0, character));
      if (character >= loveTitle.length) window.clearInterval(timer);
    }, 105);

    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "page") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === letterRef.current) setLetterVisible(true);
          if (entry.target === personalLetterRef.current) setPersonalLetterVisible(true);
          if (entry.target === endingRef.current) setEndingVisible(true);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 },
    );

    if (letterRef.current) observer.observe(letterRef.current);
    if (personalLetterRef.current) observer.observe(personalLetterRef.current);
    if (endingRef.current) observer.observe(endingRef.current);

    return () => observer.disconnect();
  }, [phase]);

  useEffect(() => {
    if (!letterVisible) return undefined;

    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedLetter(loveLetter.slice(0, character));
      if (character >= loveLetter.length) window.clearInterval(timer);
    }, 45);

    return () => window.clearInterval(timer);
  }, [letterVisible]);

  useEffect(() => {
    if (!personalLetterVisible) return undefined;

    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedPersonalLetter(personalLetter.slice(0, character));
      if (character >= personalLetter.length) window.clearInterval(timer);
    }, 16);

    return () => window.clearInterval(timer);
  }, [personalLetterVisible]);

  useEffect(() => {
    if (!endingVisible) return undefined;

    let character = 0;
    const timer = window.setInterval(() => {
      character += 1;
      setTypedEnding(endingTitle.slice(0, character));
      if (character >= endingTitle.length) window.clearInterval(timer);
    }, 120);

    return () => window.clearInterval(timer);
  }, [endingVisible]);

  function openHeart() {
    setPhase("opening");
  }

  function getPhoto(index) {
    return missingPhotos.includes(index) ? "" : photoFiles[index];
  }

  function markPhotoMissing(index) {
    setMissingPhotos((current) => (
      current.includes(index) ? current : [...current, index]
    ));
  }

  if (phase === "welcome" || phase === "opening") {
    return <WelcomeScreen isOpening={phase === "opening"} onOpen={openHeart} />;
  }
  if (phase === "bloom") return <BloomScreen />;

  return (
    <main className="love-page">
      <section aria-label="Our photos" className="gallery-section">
        <div className="gallery-content">
          <div className="photo-row">
            {photoFiles.slice(0, 5).map((_, index) => (
              <PhotoCard
                key={index}
                index={index}
                onMissing={markPhotoMissing}
                onOpen={setSelectedPhoto}
                photo={getPhoto(index)}
              />
            ))}
          </div>

          <h1 className="gallery-title">
            {typedTitle}
            {typedTitle.length < loveTitle.length && <span aria-hidden="true" className="typing-cursor" />}
          </h1>

          <div className="photo-row photo-row--bottom">
            {photoFiles.slice(5).map((_, offset) => {
              const index = offset + 5;
              return (
                <PhotoCard
                  key={index}
                  index={index}
                  onMissing={markPhotoMissing}
                  onOpen={setSelectedPhoto}
                  photo={getPhoto(index)}
                />
              );
            })}
          </div>
          <p className="scroll-cue">Scroll</p>
        </div>
      </section>

      <section
        aria-label="A letter for you"
        className={`letter-section ${letterVisible ? "is-visible" : ""}`}
        ref={letterRef}
      >
        <article className="letter-card">
          <p aria-live="polite" className="letter-copy">{typedLetter}</p>
        </article>
        <p className="keep-scrolling">Keep scrolling</p>
      </section>

      <section
        aria-label="A personal message"
        className={`letter-section personal-letter-section ${personalLetterVisible ? "is-visible" : ""}`}
        ref={personalLetterRef}
      >
        <article className="letter-card personal-letter-card">
          <p aria-live="polite" className="letter-copy personal-letter-copy">
            {typedPersonalLetter}
          </p>
        </article>
        <p className="keep-scrolling">Keep scrolling</p>
      </section>

      <section
        aria-label="A final message"
        className={`ending-section ${endingVisible ? "is-visible" : ""}`}
        ref={endingRef}
      >
        <div aria-hidden="true" className="heart-pattern">
          {backgroundHearts.map((heart) => <span key={heart}>♥</span>)}
        </div>
        <p className="keep-scrolling ending-section__cue">Keep scrolling</p>
        <h2 className="ending-title">
          {typedEnding}
          {endingVisible && typedEnding.length < endingTitle.length && (
            <span aria-hidden="true" className="typing-cursor" />
          )}
        </h2>
      </section>

      {selectedPhoto !== null && (
        <div
          className="photo-lightbox"
          onClick={(event) => event.target === event.currentTarget && setSelectedPhoto(null)}
          role="presentation"
        >
          <section aria-label={`Photo ${selectedPhoto + 1}`} aria-modal="true" className="photo-lightbox__content" role="dialog">
            <button
              aria-label="Close photo"
              className="photo-lightbox__close"
              onClick={() => setSelectedPhoto(null)}
              type="button"
            >
              ×
            </button>
            <div className={`photo-lightbox__frame photo-card--${photoColors[selectedPhoto]}`}>
              {getPhoto(selectedPhoto) ? (
                <img
                  alt={`Photo ${selectedPhoto + 1}`}
                  onError={() => markPhotoMissing(selectedPhoto)}
                  src={getPhoto(selectedPhoto)}
                />
              ) : (
                <span className="photo-placeholder">
                  <span aria-hidden="true">♥</span>
                  <small>your photo</small>
                </span>
              )}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
