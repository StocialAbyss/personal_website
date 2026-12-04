// The name intro that plays on every full page load: "Daryl Lai" rises letter
// by letter, a rule draws under it, then the panel lifts off the page. It's
// all CSS (see "Intro" in globals.css), so it starts on first paint and always
// ends hidden, even without JavaScript. It sits in the root layout, so moving
// around inside the site doesn't replay it.
const NAME = "Daryl Lai";

export default function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div>
        <p className="intro-name">
          {[...NAME].map((ch, i) => (
            <span key={i} className="intro-ch" style={{ "--i": i } as React.CSSProperties}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        <span className="intro-rule" />
      </div>
    </div>
  );
}
