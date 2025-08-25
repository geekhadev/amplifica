import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';

const Notifications = () => {
  return (
    <Button variant="outline" className="relative cursor-pointer gap-2">
      <Bell className="size-3" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-semibold text-white">
        2
      </span>
    </Button>
  );
};

export default Notifications;
