<?php

namespace App\Http\Controllers\Support;

use App\Http\Controllers\Controller;
use App\Http\Requests\Support\Permission\StorePermissionRequest;
use App\Http\Requests\Support\Permission\UpdatePermissionRequest;
use App\Models\Support\Module;
use App\Models\Support\Permission;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PermissionController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'support.permissions',
        'redirectRoute' => 'support.permissions.index',
        'resourceName' => 'Permiso',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Permission::with('module.system');

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->where(function ($q) use ($search) {
                $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                    ->orWhereRaw('LOWER(slug) LIKE ?', ['%'.$search.'%'])
                    ->orWhereHas('module', function ($q) use ($search) {
                        $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                            ->orWhereRaw('LOWER(slug) LIKE ?', ['%'.$search.'%'])
                            ->orWhereHas('system', function ($q) use ($search) {
                                $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                                    ->orWhereRaw('LOWER(slug) LIKE ?', ['%'.$search.'%']);
                            });
                    });
            });
        }

        $sortField = $request->sortField ?? 'name';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);
        $modules = Module::with('system')->get();

        return Inertia::render('Support/Permissions/Index', [
            'paginate' => $paginate,
            'modules' => $modules,
            'filters' => [
                'search' => $request->search,
                'sortField' => $sortField,
                'sortDirection' => $sortDirection,
            ],
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePermissionRequest $request)
    {
        $permission = Permission::create($request->all());

        $this->flashSuccess("{$this->params['resourceName']} creado exitosamente", ['permission' => $permission]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(Permission $permission)
    {
        return $permission->load('module.system');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePermissionRequest $request, Permission $permission)
    {
        try {
            $permission->update($request->all());

            $this->flashSuccess("{$this->params['resourceName']} actualizado exitosamente", ['permission' => $permission]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Permission $permission)
    {
        $permission->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminado exitosamente", ['permission' => $permission]);

        return redirect()->route($this->params['redirectRoute']);
    }
}
