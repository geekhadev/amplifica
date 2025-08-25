<?php

namespace App\Http\Middleware;

use App\Models\Configuration\Company;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureCompanySelected
{
    public function handle(Request $request, $next): Response
    {
        $company = session()->get('company');

        if (! $company) {
            $user = Auth::user();

            if ($user) {
                $firstCompany = Company::where('owner_id', $user->id)->first();

                if (! $firstCompany) {
                    $firstCompany = Company::first();
                }

                if ($firstCompany) {
                    session(['company' => $firstCompany]);

                    return $next($request);
                }
            }

            return redirect()->route('configuration.companies.index')
                ->with('error', 'Debes seleccionar una empresa para continuar.');
        }

        return $next($request);
    }
}
