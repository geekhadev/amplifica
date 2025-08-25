<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified', 'ensure.company'])->group(function () {
    Route::get('dashboard', [App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');
});

Route::middleware(['auth', 'verified'])->prefix('sale')->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('sale.dashboard');
});

Route::middleware(['auth', 'verified'])->prefix('store')->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('store.dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
require __DIR__.'/sale.php';
require __DIR__.'/store.php';
require __DIR__.'/support.php';
require __DIR__.'/configuration.php';
