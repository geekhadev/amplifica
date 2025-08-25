<?php

$providers = [
    App\Providers\AppServiceProvider::class,
];

// Only register Telescope in non-production environments and if the package is available
if (! app()->environment('production') && class_exists(\Laravel\Telescope\TelescopeApplicationServiceProvider::class)) {
    $providers[] = App\Providers\TelescopeServiceProvider::class;
}

return $providers;
