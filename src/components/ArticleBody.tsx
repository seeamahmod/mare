import type { Block } from "../data/articles";

function renderBlock(block: Block) {
  switch (block.kind) {
    case "h2":
      return <h2 className="title-lg mt-8">{block.text}</h2>;
    case "p":
      return <p className="text-lead text-muted">{block.text}</p>;
    case "note":
      return <p className="border-l-2 border-wine bg-blush p-5 text-small leading-[1.6] font-medium">{block.text}</p>;
    case "list":
      return (
        <ul className="flex list-disc flex-col gap-3 pl-5 text-lead text-muted marker:text-wine">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <figure className="my-6 border-y-2 border-line py-8">
          <blockquote className="font-display text-[clamp(1.625rem,1.2rem+1.6vw,2.25rem)] leading-[1.2] font-medium text-wine italic">“{block.text}”</blockquote>
          <figcaption className="mt-4 text-small text-muted">{block.by}</figcaption>
        </figure>
      );
    case "table":
      return (
        <div role="region" aria-label={block.caption} tabIndex={0} className="my-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left">
            <caption className="mb-4 text-left text-small text-muted">{block.caption}</caption>
            <thead>
              <tr className="border-b-2 border-wine">
                {block.head.map((cell, index) => (
                  <th key={index} scope="col" className="py-3 pr-5 align-bottom text-tiny caps text-muted">{cell || <span className="sr-only">Subject</span>}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([head, ...cells]) => (
                <tr key={head} className="border-b-2 border-line">
                  <th scope="row" className="py-4 pr-5 font-semibold">{head}</th>
                  {cells.map((cell, index) => (
                    <td key={index} className="py-4 pr-5">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export const ArticleBody = ({ blocks }: { blocks: Block[] }) => (
  <div className="flex flex-col gap-6">
    {blocks.map((block, index) => (
      <div key={index}>{renderBlock(block)}</div>
    ))}
  </div>
);
