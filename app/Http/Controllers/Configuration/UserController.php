<?php

namespace App\Http\Controllers\Configuration;

use App\Http\Controllers\Controller;
use App\Http\Requests\Configuration\User\StoreUserRequest;
use App\Http\Requests\Configuration\User\UpdateUserRequest;
use App\Models\Support\TypeUser;
use App\Models\User;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Inertia;

class UserController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'configuration.users',
        'redirectRoute' => 'configuration.users.index',
        'resourceName' => 'Usuario',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = User::query();

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->where('user_type', TypeUser::where('name', 'User')->first()->name);
            $query->where('owner_id', session()->get('company')->owner_id);
            $query->where(function ($q) use ($search) {
                $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                    ->orWhereRaw('LOWER(email) LIKE ?', ['%'.$search.'%'])
                    ->orWhereRaw('LOWER(user_type) LIKE ?', ['%'.$search.'%']);
            });
        }

        $sortField = $request->sortField ?? 'name';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);

        return Inertia::render('Configuration/Users/Index', [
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
    public function store(StoreUserRequest $request)
    {
        $randomPassword = Str::random(12);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($randomPassword),
            'email_verified_at' => now(),
            'user_type' => TypeUser::where('name', 'User')->first()->id,
            'owner_id' => Auth::user()->id,
        ]);

        $this->flashSuccess("{$this->params['resourceName']} creado exitosamente", [
            'user' => $user,
            'password' => $randomPassword,
        ]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        return $user;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateUserRequest $request, User $user)
    {
        try {
            $user->update($request->all());

            $this->flashSuccess("{$this->params['resourceName']} actualizado exitosamente", ['user' => $user]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminado exitosamente", ['user' => $user]);

        return redirect()->route($this->params['redirectRoute']);
    }
}
