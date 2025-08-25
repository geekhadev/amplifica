import { cn } from '@/lib/utils';
import { forwardRef } from 'react';
import FormError from './form-error';
import FormLabel from './form-label';

const FileField = forwardRef(
  ({ className, label, name, error, previewUrl, onChange, required = false, ...props }, ref) => {
    return (
      <div className="space-y-2">
        <FormLabel name={name} label={label} required={required} />
        <div
          className={cn(
            'relative flex h-32 w-full items-center justify-center rounded-lg border-2 border-dashed transition-colors',
            error ? 'border-destructive' : 'border-input hover:border-primary',
            previewUrl ? 'bg-background' : 'bg-muted/50',
            className
          )}
        >
          {previewUrl ? (
            <div className="group relative h-full w-full">
              <img
                src={previewUrl}
                alt="Preview"
                className="h-full w-full rounded-lg object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <input
                  type="file"
                  name={name}
                  onChange={onChange}
                  ref={ref}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  {...props}
                />
                <span className="text-sm font-medium text-white">Cambiar imagen</span>
              </div>
            </div>
          ) : (
            <>
              <input
                type="file"
                name={name}
                onChange={onChange}
                ref={ref}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                {...props}
              />
              <div className="text-center">
                <svg
                  className="text-muted-foreground mx-auto h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
                <p className="text-muted-foreground mt-2 text-sm">
                  Arrastra y suelta o haz clic para seleccionar
                </p>
              </div>
            </>
          )}
        </div>
        <FormError error={error} />
      </div>
    );
  }
);

FileField.displayName = 'FileField';

export default FileField;
