<?php

namespace App\Http\Controllers;

use App\Models\Sale\Order;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $company = session()->get('company');

        if (! $company) {
            return Inertia::render('dashboard', [
                'dashboardData' => [
                    'error' => 'No hay empresa seleccionada. Por favor, selecciona una empresa.',
                    'pendingOrders' => 0,
                    'processingOrders' => 0,
                    'bestSellingProducts' => [],
                    'monthlySales' => [],
                    'completedOrders' => 0,
                    'cancelledOrders' => 0,
                ],
            ]);
        }

        $companyId = $company->id;

        $pendingOrders = Order::where('company_id', $companyId)
            ->pending()
            ->count();

        $processingOrders = Order::where('company_id', $companyId)
            ->byStatus(Order::STATUS_PROCESSING)
            ->count();

        $completedOrders = Order::where('company_id', $companyId)
            ->byStatus(Order::STATUS_COMPLETED)
            ->count();

        $cancelledOrders = Order::where('company_id', $companyId)
            ->byStatus(Order::STATUS_CANCELLED)
            ->count();

        $bestSellingProducts = DB::table('sale_order_items as soi')
            ->join('sale_orders as so', 'soi.order_id', '=', 'so.id')
            ->join('store_products as sp', 'soi.product_id', '=', 'sp.id')
            ->where('so.company_id', $companyId)
            ->where('so.status', Order::STATUS_COMPLETED)
            ->groupBy('soi.product_id', 'sp.name')
            ->orderByDesc(DB::raw('SUM(soi.quantity)'))
            ->limit(5)
            ->get([
                'sp.name as name',
                DB::raw('SUM(soi.quantity) as total_units'),
                DB::raw('SUM(soi.total) as total_amount'),
            ])
            ->map(fn ($r) => [
                'name' => $r->name,
                'total' => (int) $r->total_units,
                'amount' => (float) $r->total_amount,
            ]);

        $monthlySales = Order::where('company_id', $companyId)
            ->where('status', Order::STATUS_COMPLETED)
            ->where('date', '>=', Carbon::now()->subYear())
            ->select(
                DB::raw('MONTH(date) as month'),
                DB::raw('COUNT(*) as total')
            )
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->map(function ($item) {
                $monthNames = [
                    1 => 'Ene', 2 => 'Feb', 3 => 'Mar', 4 => 'Abr',
                    5 => 'May', 6 => 'Jun', 7 => 'Jul', 8 => 'Ago',
                    9 => 'Sep', 10 => 'Oct', 11 => 'Nov', 12 => 'Dic',
                ];

                return [
                    'name' => $monthNames[$item->month] ?? $item->month,
                    'total' => (int) $item->total,
                ];
            });

        return Inertia::render('dashboard', [
            'dashboardData' => [
                'pendingOrders' => $pendingOrders,
                'processingOrders' => $processingOrders,
                'bestSellingProducts' => $bestSellingProducts,
                'monthlySales' => $monthlySales,
                'completedOrders' => $completedOrders,
                'cancelledOrders' => $cancelledOrders,
            ],
        ]);
    }
}
