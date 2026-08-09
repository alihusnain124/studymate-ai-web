import { Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ConsultantProfile } from "@/types";

interface ConsultantCardProps {
  consultant: ConsultantProfile;
  selected?: boolean;
  onSelect?: () => void;
}

export function ConsultantCard({ consultant, selected, onSelect }: ConsultantCardProps) {
  return (
    <Card className={cn("transition-colors", selected && "border-accent ring-1 ring-accent")}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold">
            {consultant.fullName
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </span>
          <div>
            <CardTitle className="text-base">{consultant.fullName}</CardTitle>
            <p className="text-xs text-muted-foreground">{consultant.title}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="size-3.5" />
          {consultant.countries.length > 0
            ? consultant.countries.map((c) => `${c.flagEmoji} ${c.name}`).join(" • ")
            : "No countries listed"}
        </p>
        <div className="mt-3 flex items-center gap-2">
          <Badge variant="secondary">{consultant.studentsCount} Students</Badge>
          {consultant.rating != null && (
            <Badge variant="outline">⭐ {consultant.rating.toFixed(1)}</Badge>
          )}
          {!consultant.isAvailable && <Badge variant="warning">Unavailable</Badge>}
        </div>
        {onSelect && (
          <Button
            type="button"
            className="mt-4 w-full"
            variant={selected ? "accent" : "outline"}
            onClick={onSelect}
          >
            {selected ? "Selected" : "Select Consultant"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
