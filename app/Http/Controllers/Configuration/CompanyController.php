<?php

namespace App\Http\Controllers\Configuration;

use App\Http\Controllers\Controller;
use App\Http\Requests\Configuration\Company\StoreCompanyRequest;
use App\Http\Requests\Configuration\Company\UpdateCompanyRequest;
use App\Models\Configuration\Channel;
use App\Models\Configuration\Company;
use App\Models\User;
use App\Traits\FileUploadTrait;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CompanyController extends Controller
{
    use FileUploadTrait, HasFlashMessages;

    protected $params = [
        'baseRoute' => 'configuration.companies',
        'redirectRoute' => 'configuration.companies.index',
        'resourceName' => 'Empresa',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Company::with(['owner', 'channels']);

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->where(function ($q) use ($search) {
                $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%'])
                    ->orWhereHas('owner', function ($q) use ($search) {
                        $q->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%']);
                    });
            });
        }

        $sortField = $request->sortField ?? 'name';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);
        $owners = User::where('user_type', 'Owner')->get();

        return Inertia::render('Configuration/Companies/Index', [
            'paginate' => $paginate,
            'owners' => $owners,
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
    public function store(StoreCompanyRequest $request)
    {
        $data = $request->all();
        $channels = $data['channels'] ?? [];
        unset($data['channels']);

        $company = Company::create($data);

        $channelTypes = ['woocommerce', 'shopify'];

        foreach ($channelTypes as $type) {
            $channelData = $channels[$type] ?? [];

            Channel::create([
                'company_id' => $company->id,
                'type' => $type,
                'url' => $channelData['url'] ?? '',
                'key' => $channelData['key'] ?? '',
                'secret' => $channelData['secret'] ?? '',
                'is_active' => $channelData['is_active'] ?? false,
            ]);
        }

        $this->flashSuccess("{$this->params['resourceName']} creada exitosamente", ['company' => $company]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(Company $company)
    {
        return $company->load('owner');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateCompanyRequest $request, Company $company)
    {
        try {
            $data = $request->all();
            $channels = $data['channels'] ?? [];
            unset($data['channels']);

            $company->update($data);

            $channelTypes = ['woocommerce', 'shopify'];

            foreach ($channelTypes as $type) {
                $channelData = $channels[$type] ?? [];
                $existingChannel = $company->channels()->where('type', $type)->first();

                if ($existingChannel) {
                    $existingChannel->update([
                        'url' => $channelData['url'] ?? '',
                        'key' => $channelData['key'] ?? '',
                        'secret' => $channelData['secret'] ?? '',
                        'is_active' => $channelData['is_active'] ?? false,
                    ]);
                } else {
                    Channel::create([
                        'company_id' => $company->id,
                        'type' => $type,
                        'url' => $channelData['url'] ?? '',
                        'key' => $channelData['key'] ?? '',
                        'secret' => $channelData['secret'] ?? '',
                        'is_active' => $channelData['is_active'] ?? false,
                    ]);
                }
            }

            $this->flashSuccess("{$this->params['resourceName']} actualizada exitosamente", ['company' => $company]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Company $company)
    {
        $company->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminada exitosamente", ['company' => $company]);

        return redirect()->route($this->params['redirectRoute']);
    }

    public function changeCompany(Company $company)
    {
        session()->put('company', $company);

        $this->flashSuccess('Seleccionada empresa '.$company->name);

        return redirect()->back();
    }
}
