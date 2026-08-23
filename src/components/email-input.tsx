import { Input } from "@/components/ui/input";

export function EmailInput(props: React.ComponentProps<"input">) {
  return <Input type="email" {...props} />;
}
