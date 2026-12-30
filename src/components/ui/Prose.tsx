import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

function Block({ text }: { text: string }) {
  if (text.startsWith("## ")) return <h2 className="pt-8 text-2xl sm:text-3xl">{text.slice(3)}</h2>;
  const lines = text.split("\n");
  if (text.startsWith("- "))
    return <ul className="list-inside list-disc space-y-2">{lines.map((l) => <li key={l}>{l.slice(2)}</li>)}</ul>;
  if (/^\d\. /.test(text))
    return <ol className="list-inside list-decimal space-y-2">{lines.map((l) => <li key={l}>{l.slice(3)}</li>)}</ol>;
  return <p className="text-lg leading-relaxed text-muted-foreground">{text}</p>;
}

export function Prose({ body, accordion }: { body: string; accordion?: boolean }) {
  const blocks = body.split("\n\n");
  if (accordion)
    return (
      <div className="border-t">
        {blocks.map((block, i) =>
          block.startsWith("## ") ? (
            <Reveal key={block}>
              <details className="group border-b py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl">
                  {block.slice(3)}
                  <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-4 leading-relaxed text-muted-foreground">{blocks[i + 1]}</p>
              </details>
            </Reveal>
          ) : null,
        )}
      </div>
    );
  return (
    <div className="space-y-4">
      {blocks.map((block) => <Reveal key={block}><Block text={block} /></Reveal>)}
    </div>
  );
}
