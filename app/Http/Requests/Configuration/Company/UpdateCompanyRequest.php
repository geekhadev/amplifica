<?php

namespace App\Http\Requests\Configuration\Company;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCompanyRequest extends FormRequest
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
            'name' => ['required', 'string', 'min:3', 'max:255', 'unique:configuration_companies,name,'.$this->company->id],
            'owner_id' => ['required', 'uuid', 'exists:users,id'],
            'channels' => ['array'],
            'channels.woocommerce' => ['array'],
            'channels.woocommerce.url' => ['nullable', 'string', 'url'],
            'channels.woocommerce.key' => ['nullable', 'string', 'max:255'],
            'channels.woocommerce.secret' => ['nullable', 'string', 'max:255'],
            'channels.woocommerce.is_active' => ['boolean'],
            'channels.shopify' => ['array'],
            'channels.shopify.url' => ['nullable', 'string', 'url'],
            'channels.shopify.key' => ['nullable', 'string', 'max:255'],
            'channels.shopify.secret' => ['nullable', 'string', 'max:255'],
            'channels.shopify.is_active' => ['boolean'],
        ];
    }

    /**
     * Configure the validator instance.
     */
    public function withValidator($validator)
    {
        $validator->after(function ($validator) {
            $channels = $this->input('channels', []);

            foreach ($channels as $channel) {
                if (isset($channel['is_active']) && $channel['is_active']) {
                    if (empty($channel['url']) || empty($channel['key']) || empty($channel['secret'])) {
                        $validator->errors()->add('channels.'.$channel['type'].'.is_active', 'No se puede activar el canal '.$channel['type'].' sin completar todos los campos requeridos.');
                    }
                }
            }
        });
    }
}
