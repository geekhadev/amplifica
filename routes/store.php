<?php

use App\Http\Controllers\Store\ProductController;
use Illuminate\Support\Facades\Route;

$PREFIX = 'store';

Route::middleware(['auth', 'verified', 'ensure.company'])->prefix($PREFIX)->group(function () use ($PREFIX) {
    Route::resource('products', ProductController::class)->names($PREFIX.'.products');
});
