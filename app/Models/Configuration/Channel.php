<?php

namespace App\Models\Configuration;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Channel extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'configuration_channels';

    protected $fillable = [
        'company_id',
        'type',
        'url',
        'key',
        'secret',
        'is_active',
    ];

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }
}
