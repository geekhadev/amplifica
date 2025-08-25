<?php

namespace Database\Seeders\Configuration;

use App\Models\Support\TypeUser;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminUsers = [
            [
                'name' => 'Root',
                'email' => 'root@example.com',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
                'user_type' => TypeUser::where('name', 'Root')->first()->name,
            ],
            [
                'name' => 'Irwing Naranjo',
                'email' => 'khalisser@gmail.com',
                'password' => Hash::make('qwerty123'),
                'email_verified_at' => now(),
                'user_type' => TypeUser::where('name', 'Owner')->first()->name,
            ],
        ];

        foreach ($adminUsers as $user) {
            User::create([
                'id' => (string) Str::uuid(),
                ...$user,
            ]);
        }

        User::factory()->count(100)->create([
            'user_type' => TypeUser::where('name', 'User')->first()->name,
            'owner_id' => User::where('email', 'khalisser@gmail.com')->first()->id,
        ]);
    }
}
