<?php

namespace Database\Seeders\Configuration;

use App\Models\Configuration\Company;
use App\Models\User;
use Illuminate\Database\Seeder;

class CompanySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $owner = User::where('email', 'khalisser@gmail.com')->first();

        $companies = [
            [
                'name' => 'Home Store',
            ],
            [
                'name' => 'Futbol Store',
            ],
        ];

        foreach ($companies as $company) {
            Company::create([
                'name' => $company['name'],
                'owner_id' => $owner->id,
            ]);
        }
    }
}
