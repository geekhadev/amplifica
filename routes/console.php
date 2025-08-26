<?php

use App\Models\Configuration\Channel;
use App\Services\WordPressService;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schedule;

Schedule::call(function () {

    $channels = Channel::where('type', 'woocommerce')
        ->where('is_active', true)
        ->get();

    foreach ($channels as $channel) {
        $wordPressService = new WordPressService($channel->key, $channel->secret, $channel->url);
        $wordPressService->syncProducts();
        $wordPressService->syncOrders();
    }

    Log::info('Sincronización de productos completada');
})->everyTenSeconds();
