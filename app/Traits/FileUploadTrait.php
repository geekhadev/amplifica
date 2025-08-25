<?php

namespace App\Traits;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

trait FileUploadTrait
{
    /**
     * Sube un archivo usando el request y el nombre del campo del archivo.
     *
     * @return string|null
     */
    public function uploadFile(Request $request, string $fieldName, string $path, string $directory = 'company-icons', ?string $oldPath = null)
    {
        if (! $request->hasFile($fieldName)) {
            return null;
        }
        $file = $request->file($fieldName);
        $extension = $file->getClientOriginalExtension();
        if (! preg_match('/\.'.preg_quote($extension, '/').'$/', $path)) {
            $path .= '.'.$extension;
        }
        $disk = config('filesystems.default');
        if ($oldPath && Storage::disk($disk)->exists($oldPath)) {
            Storage::disk($disk)->delete($oldPath);
        }

        return $file->storeAs($directory, $path, $disk);
    }
}
