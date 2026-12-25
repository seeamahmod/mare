import { ChevronDownIcon } from "./icons";

export const Accordion = ({ items }: { items: { question: string; answer: string }[] }) => (
  <div className="border-b-2 border-wine/20">
    {items.map((item) => (
      <details key={item.question} name="questions" className="group border-t-2 border-wine/20">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
          <h3 className="title-md">{item.question}</h3>
          <ChevronDownIcon className="text-wine transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <p className="max-w-[640px] pb-7 text-body text-muted">{item.answer}</p>
      </details>
    ))}
  </div>
);
