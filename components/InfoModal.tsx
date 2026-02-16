import type { ModalContent } from "@/lib/modals";

interface InfoModalProps {
  content: ModalContent;
}

export default function InfoModal({ content }: InfoModalProps) {
  return (
    <div>
      <div className="text-center mb-4">
        <span className="text-4xl">{content.emoji}</span>
        <h2 className="font-serif text-2xl text-wedding-charcoal mt-2">
          {content.title}
        </h2>
      </div>
      <div className="space-y-3">
        {content.paragraphs.map((paragraph, i) => (
          <p key={i} className="text-wedding-warm leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}
