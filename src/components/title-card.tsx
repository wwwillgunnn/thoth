import "~/components/components.css";
import TitleCardExamples from "./title-card-examples";

interface TitleCardProps {
  onSend: (text: string) => void;
}

export default function TitleCard(props: TitleCardProps) {
  return (
    <div class="title-card">
      <div class="title-card__header">
        <img src="images/thoth-icon.png" alt="Thoth Icon" />
        <h1 style="color: var(--icon-gold);">THOTH</h1>
        <hr class="title-card__divider" />
        <h1>Ask Thoth</h1>
      </div>

      <TitleCardExamples onSend={props.onSend} />
    </div>
  );
}
