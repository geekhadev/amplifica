<?php

use App\Http\Controllers\Store\ProductController;
use Illuminate\Support\Facades\Route;

$PREFIX = 'store';

Route::middleware(['auth', 'verified', 'ensure.company'])->prefix($PREFIX)->group(function () use ($PREFIX) {
    Route::get('products/download', [ProductController::class, 'download'])->name($PREFIX.'.products.download');
    Route::resource('products', ProductController::class)->names($PREFIX.'.products');
});
