<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Support\ModuleController;
use App\Http\Controllers\Support\PermissionController;
use App\Http\Controllers\Support\SystemController;
use App\Http\Controllers\Support\TypeUserController;
use Illuminate\Support\Facades\Route;

$PREFIX = 'support';

Route::middleware(['auth', 'verified', 'ensure.company'])->prefix($PREFIX)->group(function () use ($PREFIX) {

    Route::get('dashboard', [DashboardController::class, 'index'])->name($PREFIX.'.dashboard');

    Route::get('systems/all', [SystemController::class, 'getAll'])->name($PREFIX.'.systems.all');
    Route::resource('systems', SystemController::class)->names($PREFIX.'.systems');

    Route::resource('modules', ModuleController::class)->names($PREFIX.'.modules');
    Route::resource('permissions', PermissionController::class)->names($PREFIX.'.permissions');
    Route::resource('type-users', TypeUserController::class)->names($PREFIX.'.type-users');
});
