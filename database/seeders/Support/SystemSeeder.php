<?php

namespace Database\Seeders\Support;

use App\Models\Support\Module;
use App\Models\Support\Permission;
use App\Models\Support\System;
use Illuminate\Database\Seeder;

class SystemSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissionsCrud = ['index', 'create', 'edit', 'destroy'];

        $systems = [
            [
                'name' => 'Menú',
                'slug' => 'menu',
                'orden' => 3,
                'modules' => [
                    [
                        'name' => 'Dashboard',
                        'slug' => 'dashboard',
                        'permissions' => ['dashboard'],
                    ],
                    [
                        'name' => 'Clientes',
                        'slug' => 'customers',
                        'permissions' => [...$permissionsCrud],
                    ],
                    [
                        'name' => 'Productos',
                        'slug' => 'products',
                        'permissions' => [...$permissionsCrud],
                    ],
                    [
                        'name' => 'Usuarios',
                        'slug' => 'users',
                        'permissions' => [...$permissionsCrud],
                    ],
                    [
                        'name' => 'Empresas',
                        'slug' => 'companies',
                        'permissions' => [...$permissionsCrud],
                    ],
                ],
            ],
        ];

        foreach ($systems as $systemData) {
            $modules = $systemData['modules'];
            unset($systemData['modules']);

            $system = System::create($systemData);

            foreach ($modules as $moduleData) {
                $permissions = $moduleData['permissions'];
                unset($moduleData['permissions']);

                $module = Module::create([
                    ...$moduleData,
                    'system_id' => $system->id,
                ]);

                foreach ($permissions as $permission) {
                    Permission::create([
                        'name' => $permission,
                        'slug' => $permission,
                        'module_id' => $module->id,
                    ]);
                }
            }
        }
    }
}
