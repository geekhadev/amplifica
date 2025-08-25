import { Label } from '@/components/ui/label';

export default function FormLabel({ name, label, required = false }) {
  return (
    <Label htmlFor={name}>
      {label} {required && <span className="text-red-500">*</span>}
    </Label>
  );
}
