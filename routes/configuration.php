<?php

use App\Http\Controllers\Configuration\CompanyController;
use App\Http\Controllers\Configuration\UserController;
use Illuminate\Support\Facades\Route;

$PREFIX = 'configuration';

Route::middleware(['auth', 'verified'])->prefix($PREFIX)->group(function () use ($PREFIX) {
    Route::resource('users', UserController::class)->names($PREFIX.'.users');

    Route::post('companies/{company}/change-company', [CompanyController::class, 'changeCompany'])->name($PREFIX.'.companies.change-company');
    Route::resource('companies', CompanyController::class)->names($PREFIX.'.companies');
});
