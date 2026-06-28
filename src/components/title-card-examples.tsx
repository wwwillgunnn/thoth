import "~/components/components.css";

interface TitleCardExamplesProps {
  onSend: (text: string) => void;
}

export default function TitleCardExamples(props: TitleCardExamplesProps) {
  return (
    <div>
      <h2 style="color: var(--text-secondary)">
        Your compliance copilot for policies, controls and risk
      </h2>

      <div class="example-card-container">
        <div class="example-card" onClick={() => props.onSend("Summarise this policy attached")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="icon"
            style="color: var(--icon-gold);"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <p>Summarise this policy attached</p>
        </div>

        <div class="example-card" onClick={() => props.onSend("Compare GDPR and SOC 2")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="icon"
            style="color: var(--icon-gold);"
          >
            <rect x="2" y="3" width="8" height="18" rx="1" />
            <rect x="14" y="3" width="8" height="18" rx="1" />
            <line x1="6" y1="7" x2="6" y2="7" />
            <line x1="18" y1="7" x2="18" y2="7" />
            <line x1="6" y1="11" x2="6" y2="11" />
            <line x1="18" y1="11" x2="18" y2="11" />
            <line x1="6" y1="15" x2="6" y2="15" />
            <line x1="18" y1="15" x2="18" y2="15" />
          </svg>
          <p>Compare GDPR and SOC 2</p>
        </div>

        <div class="example-card" onClick={() => props.onSend("Create a vendor risk checklist")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="icon"
            style="color: var(--icon-gold);"
          >
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            <polyline points="9 14 11 16 15 12" />
          </svg>
          <p>Create a vendor risk checklist</p>
        </div>

        <div class="example-card" onClick={() => props.onSend("What regulations apply?")}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="icon"
            style="color: var(--icon-gold);"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <polyline points="9 12 11 14 15 10" />
          </svg>
          <p>What regulations apply?</p>
        </div>
      </div>
    </div>
  );
}
