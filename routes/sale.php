<?php

use App\Http\Controllers\Sale\OrderController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

$PREFIX = 'sale';

Route::middleware(['auth', 'verified', 'ensure.company'])->prefix($PREFIX)->group(function () use ($PREFIX) {

    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name($PREFIX.'.dashboard');

    Route::get('orders/download', [OrderController::class, 'download'])->name($PREFIX.'.orders.download');
    Route::resource('orders', OrderController::class)->except(['create', 'store', 'edit', 'update'])->names($PREFIX.'.orders');
});
