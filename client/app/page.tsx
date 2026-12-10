
"use client";

import { FormEvent, useState } from "react";

const services = [
  {
    icon: "⌁",
    name: "Plumbing",
    detail: "Leaks, taps & pipes",
  },
  {
    icon: "ϟ",
    name: "Electrical",
    detail: "Wiring, lights & power",
  },
  {
    icon: "◉",
    name: "Appliances",
    detail: "Repair & maintenance",
  },
  {
    icon: "▣",
    name: "Phone repair",
    detail: "Screens, batteries & more",
  },
];

export default function Home() {
  // State
  const [requestOpen, setRequestOpen] = useState(false);
  const [service, setService] = useState("");
  const [sent, setSent] = useState(false);

  // Open the request form
  function startRequest(name = "") {
    setService(name);
    setSent(false);
    setRequestOpen(true);
  }

  // Handle form submission
  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main>
      {/* Navigation */}
      <nav className="nav">
        <a className="brand" href="#">
          fix<span>link</span><i>.</i>
        </a>

        <div className="navLinks">
          <a href="#services">Services</a>
          <a href="#how">How it works</a>

          <button
            className="navCta"
            onClick={() => startRequest()}
          >
            Find a pro <span>↗</span>
          </button>
        </div>
      </nav>

      {/* Hero section */}
      <section className="hero">
        <div className="heroCopy">
          <div className="eyebrow">
            <span className="liveDot" />
            YOUR NEIGHBORHOOD, BETTER CONNECTED
          </div>

          <h1>
            Good help is
            <br />
            closer than <em>you think.</em>
          </h1>

          <p>
            Find skilled local pros for the little fixes and big
            projects that make a house feel like home.
          </p>

          <a className="primary" href="#services">
            Explore services <span>→</span>
          </a>

          <div className="trust">
            <div className="avatars">
              <b>ሀ</b>
              <b>A</b>
              <b>M</b>
              <b>+</b>
            </div>

            <span>
              Local pros. Real people.
              <br />
              <strong>Here when you need them.</strong>
            </span>
          </div>
        </div>

        {/* Hero illustration */}
        <div className="heroArt">
          <div className="sun" />

          <div className="house">
            <div className="roof" />

            <div className="houseBody">
              <div className="window" />
              <div className="door" />
            </div>
          </div>

          <div className="plant plantOne">✳</div>
          <div className="plant plantTwo">✳</div>

          <div className="floatCard">
            <span className="check">✓</span>

            <div>
              <strong>A little fix, done right.</strong>
              <small>That's the FixLink feeling.</small>
            </div>
          </div>

          <div className="location">
            ⌖ &nbsp;ADDIS ABABA, ETHIOPIA
          </div>
        </div>
      </section>

      {/* Services section */}
      <section className="services" id="services">
        <div className="sectionTop">
          <div>
            <div className="eyebrow">
              THE RIGHT PERSON FOR THE JOB
            </div>

            <h2>What needs fixing?</h2>
          </div>

          <button onClick={() => startRequest()}>
            All services <span>↗</span>
          </button>
        </div>

        <div className="serviceGrid">
          {services.map((s) => (
            <button
              className="service"
              onClick={() => startRequest(s.name)}
              key={s.name}
            >
              <div className="serviceIcon">{s.icon}</div>

              <div>
                <strong>{s.name}</strong>
                <small>{s.detail}</small>
              </div>

              <span className="arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* How it works section */}
      <section className="how" id="how">
        <div>
          <div className="eyebrow">
            A SIMPLE WAY TO GET IT SORTED
          </div>

          <h2>
            From “something’s broken”
            <br />
            to “all taken care of.”
          </h2>
        </div>

        <div className="steps">
          <article>
            <span>01</span>
            <strong>Tell us what you need</strong>
            <p>
              Describe the fix, where you are, and when works for you.
            </p>
          </article>

          <article>
            <span>02</span>
            <strong>Compare local offers</strong>
            <p>
              Review estimates and arrival times from available providers.
            </p>
          </article>

          <article>
            <span>03</span>
            <strong>Choose your pro</strong>
            <p>
              Pick the provider that feels right and follow your booking.
            </p>
          </article>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <span className="brand">
          fix<span>link</span><i>.</i>
        </span>

        <span>Making local know-how easier to find.</span>

        <span>
          Built for Addis Ababa <b>✳</b>
        </span>
      </footer>

      {/* Request modal */}
      {requestOpen && (
        <div
          className="modalBackdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setRequestOpen(false);
            }
          }}
        >
          <section
            className="requestModal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="requestTitle"
          >
            <button
              className="modalClose"
              onClick={() => setRequestOpen(false)}
              aria-label="Close request form"
            >
              ×
            </button>

            {/* Success state */}
            {sent ? (
              <div className="successState">
                <span className="successIcon">✓</span>

                <div className="eyebrow">REQUEST READY</div>

                <h2 id="requestTitle">
                  You’re on your way.
                </h2>

                <p>
                  Your details are ready in this demo. Provider matching
                  will be available when FixLink is connected to its backend.
                </p>

                <button
                  className="primary"
                  onClick={() => setRequestOpen(false)}
                >
                  Done <span>→</span>
                </button>
              </div>
            ) : (
              <>
                {/* Request form */}
                <div className="eyebrow">
                  LET’S FIND THE RIGHT HELP
                </div>

                <h2 id="requestTitle">
                  Tell us what needs fixing.
                </h2>

                <p className="formIntro">
                  Share a few details and we’ll help you get started.
                </p>

                <form onSubmit={submitRequest}>
                  <label>
                    Type of service

                    <select
                      required
                      value={service}
                      onChange={(event) => setService(event.target.value)}
                    >
                      <option value="" disabled>
                        Select a service
                      </option>

                      {services.map((item) => (
                        <option key={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    What’s the problem?

                    <textarea
                      required
                      minLength={8}
                      placeholder="A short description helps a pro understand the job."
                      rows={3}
                    />
                  </label>

                  <label>
                    Your area in Addis Ababa

                    <input
                      required
                      placeholder="e.g. Bole, Kazanchis, or your neighborhood"
                    />
                  </label>

                  <div className="formRow">
                    <label>
                      Preferred date

                      <input type="date" required />
                    </label>

                    <label>
                      Preferred time

                      <select required defaultValue="">
                        <option value="" disabled>
                          Select a time
                        </option>

                        <option>Morning</option>
                        <option>Afternoon</option>
                        <option>Evening</option>
                        <option>Flexible</option>
                      </select>
                    </label>
                  </div>

                  <button
                    className="primary submitRequest"
                    type="submit"
                  >
                    See confirmation <span>→</span>
                  </button>

                  <small className="demoNote">
                    Demo only: the request isn’t sent or saved yet.
                  </small>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
