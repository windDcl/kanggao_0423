import { parseMarkdown } from "@/lib/markdown";

import styles from "@/components/RichText.module.css";

export function RichText({ content }: { content: string }) {
  const blocks = parseMarkdown(content);
  return (
    <div className={styles.content}>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return <h2 key={`${block.text}-${index}`}>{block.text}</h2>;
        }
        if (block.type === "h3") {
          return <h3 key={`${block.text}-${index}`}>{block.text}</h3>;
        }
        if (block.type === "list") {
          return (
            <ul key={`list-${index}`}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={`${block.text}-${index}`}>{block.text}</p>;
      })}
    </div>
  );
}
