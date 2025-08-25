import { Input } from '@/components/ui/input';
import FormError from './form-error';
import FormLabel from './form-label';

export default function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  error,
  className,
  type = 'text',
  inputClassName,
  ...props
}) {
  return (
    <div className={`items-center gap-4 ${className ? className : ''}`}>
      <FormLabel name={name} label={label} required={required} />
      <Input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value || ''}
        onChange={onChange}
        required={required}
        {...props}
        className={inputClassName}
      />
      <FormError error={error} />
    </div>
  );
}
