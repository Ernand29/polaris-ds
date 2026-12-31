import * as React from "react";
import { ChevronRight, File, Folder } from "lucide-react";
import { cn } from "../lib/utils";

export type TreeNode = { name: string; children?: TreeNode[] };

/** Nested folder/file list with current selection (theme editor, app files). */
export function FileTree({ nodes, selected, onSelect, className }: { nodes: TreeNode[]; selected?: string; onSelect?: (path: string) => void; className?: string }) {
  const render = (list: TreeNode[], prefix: string, depth: number) =>
    list.map((n) => {
      const path = prefix ? `${prefix}/${n.name}` : n.name;
      const folder = Boolean(n.children);
      return (
        <div key={path}>
          <button
            type="button"
            onClick={() => (folder ? undefined : onSelect?.(path))}
            aria-current={selected === path ? "true" : undefined}
            style={{ paddingLeft: 8 + depth * 14 }}
            className={cn("flex h-7 w-full cursor-pointer items-center gap-1.5 rounded-sm pr-2 text-left text-body-md outline-none hover:bg-surface-hover focus-visible:shadow-item-focus", selected === path ? "bg-surface-selected text-content-primary" : "text-content-secondary")}
          >
            {folder ? <ChevronRight className="size-3 text-icon-tertiary" /> : <span className="w-3" />}
            {folder ? <Folder className="size-3.5 text-icon-secondary" /> : <File className="size-3.5 text-icon-secondary" />}
            <span className="truncate">{n.name}</span>
          </button>
          {folder ? render(n.children!, path, depth + 1) : null}
        </div>
      );
    });
  return <div className={cn("rounded-md border border-border-secondary bg-surface-card py-1.5 font-mono text-body-sm", className)}>{render(nodes, "", 0)}</div>;
}
