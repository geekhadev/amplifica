<?php

namespace App\Http\Requests\Store\Product;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProductRequest extends FormRequest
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
            'name' => [
                'required',
                'string',
                'min:3',
                'max:255',
                'unique:store_products,name,'.$this->product->id.',id,company_id,'.session()->get('company')->id,
            ],
            'sku_part' => [
                'nullable',
                'string',
                'max:50',
                'unique:store_products,sku_part,'.$this->product->id.',id,company_id,'.session()->get('company')->id,
            ],
            'price' => [
                'required',
                'numeric',
                'min:0',
                'max:1000000000',
            ],
            'channel_id' => [
                'nullable',
                'uuid',
                'exists:configuration_channels,id',
            ],
        ];
    }
}
