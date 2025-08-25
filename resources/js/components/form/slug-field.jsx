import { Input } from '@/components/ui/input';
import FormError from './form-error';
import FormLabel from './form-label';

export default function SlugField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  className,
  prefix,
}) {
  return (
    <div className={`items-center gap-4 ${className}`}>
      <FormLabel name={name} label={label} required={required} />
      <div className="flex items-center">
        {prefix && (
          <div className="flex items-center rounded-l-md border border-r-0 bg-gray-100 px-3 py-2 text-sm text-gray-500">
            {prefix}/
          </div>
        )}
        <Input
          id={name}
          name={name}
          type="text"
          placeholder={placeholder}
          defaultValue={value || ''}
          onChange={onChange}
          required={required}
          className={prefix ? 'rounded-l-none' : ''}
        />
      </div>
      <FormError error={error} />
    </div>
  );
}
