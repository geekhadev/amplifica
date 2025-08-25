<?php

namespace App\Http\Requests\Support\Permission;

use Illuminate\Foundation\Http\FormRequest;

class StorePermissionRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'module_id' => ['required', 'exists:support_modules,id'],
            'name' => [
                'required',
                'string',
                'min:3',
                'max:255',
                function ($attribute, $value, $fail) {
                    $exists = \App\Models\Support\Permission::where('module_id', $this->module_id)
                        ->where('name', $value)
                        ->exists();

                    if ($exists) {
                        $fail('El nombre del permiso ya existe en este módulo.');
                    }
                },
            ],
            'slug' => [
                'required',
                'string',
                'min:3',
                'max:255',
                function ($attribute, $value, $fail) {
                    $exists = \App\Models\Support\Permission::where('module_id', $this->module_id)
                        ->where('slug', $value)
                        ->exists();

                    if ($exists) {
                        $fail('El slug del permiso ya existe en este módulo.');
                    }
                },
            ],
        ];
    }
}
