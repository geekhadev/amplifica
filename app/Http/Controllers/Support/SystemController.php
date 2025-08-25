<?php

namespace App\Http\Controllers\Support;

use App\Http\Controllers\Controller;
use App\Http\Requests\Support\System\StoreSystemRequest;
use App\Http\Requests\Support\System\UpdateSystemRequest;
use App\Models\Support\System;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;

class SystemController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'support.systems',
        'redirectRoute' => 'support.systems.index',
        'resourceName' => 'Sistema',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = System::query();

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                ->orWhereRaw('LOWER(slug) LIKE ?', ['%'.$search.'%']);
        }

        $sortField = $request->sortField ?? 'orden';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);

        return Inertia::render('Support/Systems/Index', [
            'paginate' => $paginate,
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
    public function store(StoreSystemRequest $request)
    {
        $system = System::create($request->all());

        $this->flashSuccess("{$this->params['resourceName']} creado exitosamente", ['system' => $system]);

        Cache::forget('systems.'.session()->get('company')->id);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(System $system)
    {
        return $system;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateSystemRequest $request, System $system)
    {
        try {
            $system->update($request->all());

            $this->flashSuccess("{$this->params['resourceName']} actualizado exitosamente", ['system' => $system]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        Cache::forget('systems.'.session()->get('company')->id);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(System $system)
    {
        $system->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminado exitosamente", ['system' => $system]);

        Cache::forget('systems.'.session()->get('company')->id);

        return redirect()->route($this->params['redirectRoute']);
    }

    public function getAll()
    {
        $systems = Cache::remember('systems.'.session()->get('company')->id, 60, function () {
            return System::ordered()->get();
        });

        return response()->json($systems);
    }
}
