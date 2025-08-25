<?php

namespace App\Http\Requests\Support\System;

use Illuminate\Foundation\Http\FormRequest;

class UpdateSystemRequest extends FormRequest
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
            'name' => ['required', 'string', 'min:3', 'max:255', 'unique:support_systems,name,'.$this->system->id],
            'slug' => ['required', 'string', 'min:3', 'max:255', 'unique:support_systems,slug,'.$this->system->id],
            'orden' => ['required', 'integer', 'min:1', 'unique:support_systems,orden,'.$this->system->id],
        ];
    }
}
