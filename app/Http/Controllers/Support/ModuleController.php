<?php

namespace App\Http\Controllers\Support;

use App\Http\Controllers\Controller;
use App\Http\Requests\Support\Module\StoreModuleRequest;
use App\Http\Requests\Support\Module\UpdateModuleRequest;
use App\Models\Support\Module;
use App\Models\Support\System;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ModuleController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'support.modules',
        'redirectRoute' => 'support.modules.index',
        'resourceName' => 'Módulo',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Module::with('system');

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->where(function ($q) use ($search) {
                $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                    ->orWhereRaw('LOWER(slug) LIKE ?', ['%'.$search.'%'])
                    ->orWhereHas('system', function ($q) use ($search) {
                        $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                            ->orWhereRaw('LOWER(slug) LIKE ?', ['%'.$search.'%']);
                    });
            });
        }

        $sortField = $request->sortField ?? 'name';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);
        $systems = System::all();

        return Inertia::render('Support/Modules/Index', [
            'paginate' => $paginate,
            'systems' => $systems,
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
    public function store(StoreModuleRequest $request)
    {
        $module = Module::create($request->all());

        $this->flashSuccess("{$this->params['resourceName']} creado exitosamente", ['module' => $module]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(Module $module)
    {
        return $module->load('system');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateModuleRequest $request, Module $module)
    {
        try {
            $module->update($request->all());

            $this->flashSuccess("{$this->params['resourceName']} actualizado exitosamente", ['module' => $module]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Module $module)
    {
        $module->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminado exitosamente", ['module' => $module]);

        return redirect()->route($this->params['baseRoute'].'.index');
    }
}
