import { Building2 } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Building2 className="h-6 w-6 text-primary" />
      <span className="text-lg font-bold text-foreground">EmpConnect</span>
    </Link>
  );
}
