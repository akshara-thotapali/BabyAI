import { Baby } from 'lucide-react';
import Link from 'next/link';

export default function AppLogo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 text-lg font-semibold text-primary px-2">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Baby className="h-6 w-6" />
      </div>
      <span className="font-headline text-primary/90">BabyCare AI</span>
    </Link>
  );
}
