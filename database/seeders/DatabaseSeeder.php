<?php

namespace Database\Seeders;

use Database\Seeders\Configuration\CompanySeeder;
use Database\Seeders\Configuration\UserSeeder;
use Database\Seeders\Support\SystemSeeder;
use Database\Seeders\Support\TypeUserSeeder;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            SystemSeeder::class,
            TypeUserSeeder::class,
            UserSeeder::class,
            CompanySeeder::class,
        ]);
    }
}
