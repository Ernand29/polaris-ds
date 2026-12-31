"use client";
import * as React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "./button";

/** Footer action for an index table or resource list that loads the next page in place. */
export function LoadMoreButton({
  loading,
  children = "Load more",
  onClick,
}: {
  loading?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <div className="flex justify-center border-t border-border-secondary bg-surface-card py-3">
      <Button variant="secondary" size="sm" loading={loading} onClick={onClick}>
        {children}
      </Button>
    </div>
  );
}
void Loader2;
