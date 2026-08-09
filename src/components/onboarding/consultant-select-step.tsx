"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchConsultants } from "@/features/consultants/thunk";
import { ConsultantCard } from "./consultant-card";

interface ConsultantSelectStepProps {
  value: string;
  onSelect: (consultantId: string) => void;
}

export function ConsultantSelectStep({ value, onSelect }: ConsultantSelectStepProps) {
  const dispatch = useAppDispatch();
  const { items: consultants, status } = useAppSelector((state) => state.consultants);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      dispatch(fetchConsultants(query ? { q: query } : undefined));
    }, 300);
    return () => clearTimeout(timeout);
  }, [query, dispatch]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search consultants by name…"
          className="pl-10"
        />
      </div>

      <div className="mt-4 max-h-[26rem] overflow-y-auto pr-1">
        {status === "loading" && consultants.length === 0 ? (
          <div className="flex justify-center py-10">
            <Spinner className="size-6" />
          </div>
        ) : consultants.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No consultants match your search.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {consultants.map((consultant) => (
              <ConsultantCard
                key={consultant.id}
                consultant={consultant}
                selected={value === consultant.id}
                onSelect={() => onSelect(consultant.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
