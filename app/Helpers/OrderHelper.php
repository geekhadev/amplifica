<?php

namespace App\Helpers;

use App\Models\Sale\Order;

class OrderHelper
{
    /**
     * Obtiene todos los estados disponibles para las órdenes
     */
    public static function getStatuses(): array
    {
        return Order::getAvailableStatuses();
    }

    /**
     * Obtiene el nombre legible de un estado
     */
    public static function getStatusName(string $status): string
    {
        $statuses = self::getStatuses();

        return $statuses[$status] ?? $status;
    }

    /**
     * Obtiene las clases CSS para el badge del estado
     */
    public static function getStatusBadgeClass(string $status): string
    {
        return match ($status) {
            Order::STATUS_ON_HOLD => 'bg-orange-100 text-orange-800 border-orange-200',
            Order::STATUS_PENDING => 'bg-yellow-100 text-yellow-800 border-yellow-200',
            Order::STATUS_PROCESSING => 'bg-blue-100 text-blue-800 border-blue-200',
            Order::STATUS_COMPLETED => 'bg-green-100 text-green-800 border-green-200',
            Order::STATUS_CANCELLED => 'bg-red-100 text-red-800 border-red-200',
            Order::STATUS_REFUNDED => 'bg-purple-100 text-purple-800 border-purple-200',
            Order::STATUS_FAILED => 'bg-gray-100 text-gray-800 border-gray-200',
            Order::STATUS_CHECKOUT_DRAFT => 'bg-slate-100 text-slate-800 border-slate-200',
            default => 'bg-gray-100 text-gray-800 border-gray-200',
        };
    }

    /**
     * Obtiene el icono para el estado
     */
    public static function getStatusIcon(string $status): string
    {
        return match ($status) {
            Order::STATUS_ON_HOLD => 'clock',
            Order::STATUS_PENDING => 'credit-card',
            Order::STATUS_PROCESSING => 'cog',
            Order::STATUS_COMPLETED => 'check-circle',
            Order::STATUS_CANCELLED => 'x-circle',
            Order::STATUS_REFUNDED => 'refresh-cw',
            Order::STATUS_FAILED => 'alert-circle',
            Order::STATUS_CHECKOUT_DRAFT => 'file-text',
            default => 'help-circle',
        };
    }

    /**
     * Obtiene el nombre del canal
     */
    public static function getChannelName(string $channelType): string
    {
        return match ($channelType) {
            'woocommerce' => 'WooCommerce',
            'shopify' => 'Shopify',
            'magento' => 'Magento',
            'prestashop' => 'PrestaShop',
            default => ucfirst($channelType),
        };
    }

    /**
     * Obtiene las clases CSS para el badge del canal
     */
    public static function getChannelBadgeClass(string $channelType): string
    {
        return match ($channelType) {
            'woocommerce' => 'bg-blue-100 text-blue-800',
            'shopify' => 'bg-green-100 text-green-800',
            'magento' => 'bg-orange-100 text-orange-800',
            'prestashop' => 'bg-purple-100 text-purple-800',
            default => 'bg-gray-100 text-gray-800',
        };
    }
}
