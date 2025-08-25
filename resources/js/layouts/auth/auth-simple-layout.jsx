import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@inertiajs/react';

export default function AuthSimpleLayout({ children, title }) {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-4">
            <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
              <div className="mb-1 flex items-center justify-center rounded-md">
                <img src="/amplifica.png" alt="logo" className="h-16 w-auto" />
              </div>
              <span className="sr-only">{title}</span>
            </Link>
          </div>
          <Card>
            <CardContent>{children}</CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
