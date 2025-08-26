<?php

namespace App\Http\Controllers\Sale;

use App\Helpers\OrderHelper;
use App\Http\Controllers\Controller;
use App\Models\Configuration\Channel;
use App\Models\Sale\Order;
use App\Services\WordPressService;
use App\Traits\HasFlashMessages;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'sale.orders',
        'redirectRoute' => 'sale.orders.index',
        'resourceName' => 'Orden',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $channel = Channel::where('company_id', session()->get('company')->id)
            ->where('type', 'woocommerce')
            ->where('is_active', true)
            ->first();

        if ($channel) {
            $wordPressService = new WordPressService($channel);
            $wordPressService->syncOrders();
        }

        $query = Order::with('channel', 'items.product')->where('company_id', session()->get('company')->id);

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->whereRaw('LOWER(number) LIKE ?', ['%'.$search.'%']);
        }

        if ($request->status !== null) {
            $query->where('status', $request->status);
        }

        if ($request->channel !== null) {
            $query->whereHas('channel', function ($q) use ($request) {
                $q->where('type', $request->channel);
            });
        }

        $sortField = $request->sortField ?? 'created_at';
        $sortDirection = $request->sortDirection ?? 'desc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);

        // Obtener canales disponibles para el filtro
        $channels = Channel::where('company_id', session()->get('company')->id)
            ->where('is_active', true)
            ->pluck('type')
            ->unique()
            ->mapWithKeys(function ($type) {
                return [$type => OrderHelper::getChannelName($type)];
            });

        return Inertia::render('Sale/Orders/Index', [
            'paginate' => $paginate,
            'filters' => [
                'search' => $request->search,
                'status' => $request->status,
                'channel' => $request->channel,
                'sortField' => $sortField,
                'sortDirection' => $sortDirection,
            ],
            'statuses' => OrderHelper::getStatuses(),
            'channels' => $channels,
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Order $order)
    {
        return $order;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order $order)
    {
        $order->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminada exitosamente", ['order' => $order]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Download products as CSV.
     */
    public function download(Request $request)
    {
        $orders = Order::with('channel')
            ->where('company_id', session()->get('company')->id)
            ->orderBy('date', 'desc')
            ->get();

        $filename = 'ordenes_' . date('Y-m-d_H-i-s') . '.csv';

        $csvContent = '';

        $csvContent .= chr(0xEF).chr(0xBB).chr(0xBF);

        $csvContent .= implode(',', [
            'ID',
            'Número',
            'Fecha',
            'Canal',
            'Estado',
        ]) . "\n";

        foreach ($orders as $order) {
            $csvContent .= implode(',', [
                $order->id,
                $order->number,
                $order->date,
                $order->channel->name,
                $order->status_name
            ]) . "\n";
        }

        return response($csvContent, 200, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ]);
    }
}
