import { Title } from "@solidjs/meta";

export default function About() {
  return (
    <main class="about-page">
      <Title>About Thoth</Title>

      <div class="about-card">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          style="color: var(--icon-gold);"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>

        <h1>Who is Thoth?</h1>

        <p>
          Thoth is the ancient Egyptian god of writing, knowledge, and divine
          wisdom. Depicted as an ibis-headed scribe, he was the celestial
          record-keeper who maintained the balance of the cosmos through the
          power of the written word.
        </p>

        <p>
          In Egyptian mythology, Thoth served as the vizier of the gods — the
          arbiter of disputes, the measurer of time, and the author of sacred
          texts. He was believed to have invented writing, mathematics, and the
          very framework of law that governed both gods and mortals.
        </p>

        <p>
          Our compliance chatbot takes its name and purpose from this legacy.
          Just as Thoth brought order through knowledge, this tool helps you
          navigate the complex landscape of policies, regulations, and risk with
          clarity and precision.
        </p>
      </div>

      <style>{`
        .about-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background-image: url("/images/background-desktop.png");
          background-size: cover;
        }

        .about-card {
          box-sizing: border-box;
          max-width: 640px;
          padding: 3rem;
          background-color: var(--card-glass);
          border: 1px solid var(--card-border);
          border-radius: 12px;
          box-shadow: 0 4px 6px var(--card-shadow);
          text-align: center;
        }

        .about-card h1 {
          margin: 1rem 0 0;
          font-size: 2rem;
          color: var(--text-primary);
        }

        .about-card p {
          margin: 1.5rem 0 0;
          max-width: none;
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--text-secondary);
          text-align: left;
        }

        @media (max-width: 768px) {
          .about-page {
            background-image: url("/images/background-mobile.png");
          }

          .about-card {
            max-width: 90vw;
            padding: 2rem 1.5rem;
          }

          .about-card h1 {
            font-size: 1.6rem;
          }

          .about-card p {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </main>
  );
}
