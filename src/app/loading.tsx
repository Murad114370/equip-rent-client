import { Cog } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-teal-900 to-green-600 text-white shadow-sm dark:from-teal-700 dark:to-emerald-500">
          <Cog className="h-6 w-6 animate-spin [animation-duration:3s]" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}