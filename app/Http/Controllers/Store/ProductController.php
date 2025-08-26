<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\Product\StoreProductRequest;
use App\Http\Requests\Store\Product\UpdateProductRequest;
use App\Models\Configuration\Channel;
use App\Models\Store\Product;
use App\Services\WordPressService;
use App\Traits\HasFlashMessages;
use Exception;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    use HasFlashMessages;

    protected $params = [
        'baseRoute' => 'store.products',
        'redirectRoute' => 'store.products.index',
        'resourceName' => 'Producto',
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
            $wordPressService->syncProducts();
        }

        $query = Product::with('channel');
        $query->where('company_id', session()->get('company')->id);

        if ($request->search !== null) {
            $search = strtolower($request->get('search'));
            $query->whereRaw('LOWER(name) LIKE ?', ['%'.$search.'%']);
        }

        $sortField = $request->sortField ?? 'name';
        $sortDirection = $request->sortDirection ?? 'asc';

        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sortField, $sortDirection);

        $paginate = $query->paginate(15);

        $channels = Channel::where('company_id', session()->get('company')->id)
            ->where('is_active', true)
            ->get();

        return Inertia::render('Store/Products/Index', [
            'paginate' => $paginate,
            'filters' => [
                'search' => $request->search,
                'sortField' => $sortField,
                'sortDirection' => $sortDirection,
            ],
            'channels' => $channels,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProductRequest $request)
    {
        $request->merge(['company_id' => session()->get('company')->id]);

        $product = Product::create($request->all());

        $this->flashSuccess("{$this->params['resourceName']} creado exitosamente", ['product' => $product]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return $product;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProductRequest $request, Product $product)
    {
        try {
            $request->merge(['company_id' => session()->get('company')->id]);
            $product->update($request->all());

            $this->flashSuccess("{$this->params['resourceName']} actualizado exitosamente", ['product' => $product]);
        } catch (Exception $e) {
            $this->flashError("Error al actualizar {$this->params['resourceName']}", ['error' => $e->getMessage()]);
        }

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();

        $this->flashSuccess("{$this->params['resourceName']} eliminado exitosamente", ['product' => $product]);

        return redirect()->route($this->params['redirectRoute']);
    }

    /**
     * Download products as CSV.
     */
    public function download(Request $request)
    {
        $products = Product::with('channel')
            ->where('company_id', session()->get('company')->id)
            ->get();

        $filename = 'productos_' . date('Y-m-d_H-i-s') . '.csv';

        $csvContent = '';

        $csvContent .= chr(0xEF).chr(0xBB).chr(0xBF);

        $csvContent .= implode(',', [
            'ID',
            'Nombre',
            'SKU Part',
            'Precio',
            'Canal',
            'Fecha de Creación',
            'Fecha de Actualización'
        ]) . "\n";

        foreach ($products as $product) {
            $csvContent .= implode(',', [
                $product->id,
                '"' . str_replace('"', '""', $product->name) . '"',
                '"' . str_replace('"', '""', $product->sku_part) . '"',
                $product->price,
                '"' . str_replace('"', '""', $product->channel ? $product->channel->name : 'N/A') . '"',
                '"' . $product->created_at->format('Y-m-d H:i:s') . '"',
                '"' . $product->updated_at->format('Y-m-d H:i:s') . '"'
            ]) . "\n";
        }

        return response($csvContent, 200, [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ]);
    }
}
