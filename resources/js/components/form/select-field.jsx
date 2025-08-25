import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function SelectField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  error,
  options,
  className,
}) {
  return (
    <div className={cn('space-y-2', className ? className : '')}>
      {label && (
        <label className="text-sm font-medium">
          {label}
          {required && <span className="text-destructive">*</span>}
        </label>
      )}
      <Select name={name} value={value} onValueChange={onChange}>
        <SelectTrigger className="truncate overflow-hidden text-ellipsis whitespace-nowrap">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map(option => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-destructive text-sm">{error}</p>}
    </div>
  );
}
