import Order from '@/components/table/order';
import { TableCell } from '@/components/ui/table';
import { cn } from '@/lib/utils';

const SIZES = {
  min: 'w-0',
  max: 'w-auto',
};

const ALIGNS = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const ALIGN_CLASSES = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
};

export function Th({ keyName, label, order, align = 'left', size = 'max', className }) {
  return (
    <TableCell className={cn('h-[30px] items-center font-bold', SIZES[size], className)}>
      <div className={cn('flex w-full items-center', ALIGNS[align], ALIGN_CLASSES[align])}>
        <Order keyName={keyName} order={order}>
          {label}
        </Order>
      </div>
    </TableCell>
  );
}

export function Td({ label, className, align = 'left' }) {
  return (
    <TableCell className={cn('h-[30px]', ALIGNS[align], ALIGN_CLASSES[align], className)}>
      {label}
    </TableCell>
  );
}
