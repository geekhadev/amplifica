<?php

namespace App\Http\Middleware;

use App\Models\Configuration\Company;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $companies = null;
        $company = null;

        if ($request->user()) {

            if ($request->user()->user_type === 'Owner') {
                $companies = Company::where('owner_id', $request->user()->id)
                    ->orderBy('created_at', 'asc')
                    ->get();
            } else {
                $my_owner = User::where('id', $request->user()->owner_id)->first();

                $companies = Company::where('owner_id', $my_owner->id)
                    ->orderBy('created_at', 'asc')
                    ->get();
            }

            if ($companies) {
                session()->put('companies', $companies);

                if (! session()->has('company')) {
                    session()->put('company', $company);
                }

                $company = session()->get('company');
            }
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $request->user(),
            ],
            'ziggy' => fn (): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'flash' => $request->session()->get('flash'),
            'companies' => $companies,
            'company' => $company,
        ];
    }
}
