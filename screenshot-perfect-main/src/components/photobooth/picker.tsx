import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Choice } from "@/lib/photobooth";
type Node = { key: string; label: string; cols: number; guest?: boolean; choice?: Choice; children?: Node[] };
const g = (key: string, label: string): Node => ({ key, label, cols: 1, guest: true, choice: { mode: "guest", id: key } });
const TREE: Node[] = [
  { key: "plain", label: "plain", cols: 1, choice: { mode: "plain", id: "plain" } },
  {
    key: "meme",
    label: "meme",
    cols: 2,
    children: [
      { key: "hamster", label: "solo", cols: 1, guest: true, choice: { mode: "guest", id: "hamster" } },
      { key: "duo", label: "duo", cols: 2, choice: { mode: "refs", id: "duo" } },
      { key: "trio", label: "trio", cols: 2, choice: { mode: "refs", id: "trio" } },
    ],
  },
  {
    key: "artist",
    label: "artist",
    cols: 1,
    guest: true,
    children: [
      g("jb", "justin bieber"),
      {
        key: "cortis",
        label: "cortis",
        cols: 1,
        guest: true,
        children: [
          g("seonghyeon", "seonghyeon"),
          g("juhoon", "juhoon"),
          g("keonho", "keonho"),
          g("james", "james"),
          g("martin", "martin"),
        ],
      },
      g("kris", "kris jenner"),
      g("rob", "robert pattinson"),
    ],
  },
];
function Mini({ cols, guest }: { cols: number; guest?: boolean | undefined }) {
  return (
    <span className={`mini-strip${guest ? " guest" : ""}`} aria-hidden="true">
      {Array.from({ length: cols }, (_, c) => (
        <span key={c}>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} />
          ))}
        </span>
      ))}
    </span>
  );
}
export function Picker({ onPick, onBack }: { onPick: (c: Choice) => void; onBack: () => void }) {
  const [path, setPath] = useState<Node[]>([]);
  const list = path.length ? path[path.length - 1]!.children! : TREE;
  return (
    <section className="session">
      <div className="session-top">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => (path.length ? setPath(path.slice(0, -1)) : onBack())}
        >
          <ArrowLeft />
          back
        </Button>
        <span>{path.map((n) => n.label).join(" › ")}</span>
      </div>
      <div className={`mode-grid${list.length > 3 ? " wide" : ""}`}>
        {list.map((n) => (
          <button
            key={n.key}
            className="mode-card"
            onClick={() => (n.choice ? onPick(n.choice) : setPath([...path, n]))}
          >
            <Mini cols={n.cols} guest={n.guest} />
            <span>{n.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
