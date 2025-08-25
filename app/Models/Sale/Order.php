<?php

namespace App\Models\Sale;

use App\Models\Configuration\Channel;
use App\Models\Configuration\Company;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'sale_orders';

    protected $fillable = [
        'company_id',
        'channel_id',
        'number',
        'date',
        'status',
    ];

    protected $casts = [
        'date' => 'date',
    ];

    /**
     * Estados disponibles para las órdenes
     */
    const STATUS_ON_HOLD = 'on-hold';

    const STATUS_PENDING = 'pending';

    const STATUS_PROCESSING = 'processing';

    const STATUS_COMPLETED = 'completed';

    const STATUS_CANCELLED = 'cancelled';

    const STATUS_REFUNDED = 'refunded';

    const STATUS_FAILED = 'failed';

    const STATUS_CHECKOUT_DRAFT = 'checkout-draft';

    /**
     * Obtiene todos los estados disponibles
     */
    public static function getAvailableStatuses(): array
    {
        return [
            self::STATUS_ON_HOLD => 'En espera',
            self::STATUS_PENDING => 'Pendiente de pago',
            self::STATUS_PROCESSING => 'Procesando',
            self::STATUS_COMPLETED => 'Completado',
            self::STATUS_CANCELLED => 'Cancelado',
            self::STATUS_REFUNDED => 'Reembolsado',
            self::STATUS_FAILED => 'Fallido',
            self::STATUS_CHECKOUT_DRAFT => 'Borrador',
        ];
    }

    /**
     * Obtiene el nombre legible del estado
     */
    public function getStatusNameAttribute(): string
    {
        $statuses = self::getAvailableStatuses();

        return $statuses[$this->status] ?? $this->status;
    }

    /**
     * Scope para filtrar por estado
     */
    public function scopeByStatus($query, string $status)
    {
        return $query->where('status', $status);
    }

    /**
     * Scope para órdenes activas (no canceladas, reembolsadas o fallidas)
     */
    public function scopeActive($query)
    {
        return $query->whereNotIn('status', [
            self::STATUS_CANCELLED,
            self::STATUS_REFUNDED,
            self::STATUS_FAILED,
        ]);
    }

    /**
     * Scope para órdenes completadas
     */
    public function scopeCompleted($query)
    {
        return $query->where('status', self::STATUS_COMPLETED);
    }

    /**
     * Scope para órdenes pendientes
     */
    public function scopePending($query)
    {
        return $query->whereIn('status', [
            self::STATUS_ON_HOLD,
            self::STATUS_PENDING,
            self::STATUS_CHECKOUT_DRAFT,
        ]);
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    public function channel(): BelongsTo
    {
        return $this->belongsTo(Channel::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }
}
