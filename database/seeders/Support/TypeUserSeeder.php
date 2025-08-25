<?php

namespace Database\Seeders\Support;

use App\Models\Support\TypeUser;
use Illuminate\Database\Seeder;

class TypeUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $types = [
            'Root',
            'Support',
            'Owner',
            'User',
        ];

        foreach ($types as $type) {
            TypeUser::create([
                'name' => $type,
            ]);
        }
    }
}
