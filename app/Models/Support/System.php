<?php

namespace App\Models\Support;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class System extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'support_systems';

    protected $fillable = ['name', 'slug', 'orden'];

    /**
     * Get the modules for the system.
     */
    public function modules(): HasMany
    {
        return $this->hasMany(Module::class);
    }

    /**
     * Scope to order systems by orden field.
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('orden');
    }
}
