<?php

namespace App\Http\Controllers\Support;

use App\Http\Controllers\Controller;
use App\Http\Requests\Support\TypeUser\StoreTypeUserRequest;
use App\Http\Requests\Support\TypeUser\UpdateTypeUserRequest;
use App\Models\Support\TypeUser;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TypeUserController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'support.type-users',
        'redirectRoute' => 'support.type-users.index',
        'resourceName' => 'Tipo de Usuario',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = TypeUser::query();

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%']);
        }

        $sortField = $request->sortField ?? 'name';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);

        return Inertia::render('Support/TypeUsers/Index', [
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
    public function store(StoreTypeUserRequest $request)
    {
        $typeUser = TypeUser::create($request->all());

        $this->flashSuccess("{$this->params['resourceName']} creado exitosamente", ['typeUser' => $typeUser]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(TypeUser $typeUser)
    {
        return $typeUser;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTypeUserRequest $request, TypeUser $typeUser)
    {
        try {
            $typeUser->update($request->all());

            $this->flashSuccess("{$this->params['resourceName']} actualizado exitosamente", ['typeUser' => $typeUser]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TypeUser $typeUser)
    {
        $typeUser->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminado exitosamente", ['typeUser' => $typeUser]);

        return redirect()->route($this->params['redirectRoute']);
    }
}
