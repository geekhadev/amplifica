<?php

namespace App\Services;

use App\Models\Configuration\Channel;
use App\Models\Sale\Order;
use App\Models\Sale\OrderItem;
use App\Models\Store\Product;
use Exception;
use GuzzleHttp\Client;
use Illuminate\Support\Facades\Log;

class WordPressService
{
    private Client $httpClient;

    private Channel $channel;

    public function __construct(Channel $channel)
    {
        $this->httpClient = new Client([
            'http_errors' => false,
            'timeout' => 30,
        ]);

        $this->channel = $channel;
    }

    /**
     * Genera una URL firmada con OAuth para WooCommerce
     */
    private function generateSignedUrl(string $method, string $endpoint): string
    {
        $url = $this->channel->url.$endpoint;
        $parts = parse_url($url);
        $baseUri = "{$parts['scheme']}://{$parts['host']}".(isset($parts['port']) ? ":{$parts['port']}" : '').$parts['path'];

        parse_str($parts['query'] ?? '', $queryParams);
        $params = $queryParams;

        $oauth = [
            'oauth_consumer_key' => $this->channel->key,
            'oauth_nonce' => bin2hex(random_bytes(16)),
            'oauth_signature_method' => 'HMAC-SHA1',
            'oauth_timestamp' => (string) time(),
        ];

        $all = array_merge($params, $oauth);
        ksort($all, SORT_STRING);

        $encoded = [];
        foreach ($all as $k => $v) {
            $encoded[] = rawurlencode($k).'%3D'.rawurlencode((string) $v);
        }
        $paramString = implode('%26', $encoded);

        $baseString = strtoupper($method).'&'.rawurlencode($baseUri).'&'.$paramString;

        $key = rawurlencode($this->channel->secret).'&';
        $signature = base64_encode(hash_hmac('sha1', $baseString, $key, true));

        $finalParams = array_merge($all, ['oauth_signature' => $signature]);
        $qs = http_build_query($finalParams, '', '&', PHP_QUERY_RFC3986);

        return $baseUri.'?'.$qs;
    }

    /**
     * Obtiene productos de WordPress/WooCommerce
     */
    public function getProducts(): array
    {
        try {
            $signedUrl = $this->generateSignedUrl('GET', '/wp-json/wc/v3/products');

            $response = $this->httpClient->get($signedUrl);

            $response = json_decode($response->getBody()->getContents(), true);

            if (isset($response['code'])) {
                throw new Exception('Unauthorized');
            }

            return is_array($response) ? $response : [];

        } catch (Exception $e) {
            Log::error('Excepción al obtener productos de WordPress', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return [];
        }
    }

    /**
     * Sincroniza productos de WordPress con la base de datos local
     */
    public function syncProducts(): void
    {
        if (! $this->channel || ! $this->channel->key || ! $this->channel->secret || ! $this->channel->url) {
            return;
        }

        $wordpressProducts = $this->getProducts();

        foreach ($wordpressProducts as $wpProduct) {

            $product = Product::where('company_id', $this->channel->company_id)
                ->where('sku_part', $wpProduct['sku'])
                ->first();

            if ($product) {
                $product->update([
                    'name' => $wpProduct['name'],
                    'price' => $wpProduct['price'],
                ]);

                continue;
            }

            Product::create([
                'company_id' => $this->channel->company_id,
                'channel_id' => $this->channel->id,
                'name' => $wpProduct['name'],
                'sku_part' => $wpProduct['sku'],
                'price' => $wpProduct['price'],
            ]);
        }
    }

    /**
     * Obtiene productos de WordPress/WooCommerce
     */
    public function getOrders(): array
    {
        try {
            $signedUrl = $this->generateSignedUrl('GET', '/wp-json/wc/v3/orders');

            $response = $this->httpClient->get($signedUrl);

            $response = json_decode($response->getBody()->getContents(), true);

            if (isset($response['code'])) {
                throw new Exception('Unauthorized');
            }

            return is_array($response) ? $response : [];

        } catch (Exception $e) {
            Log::error('Excepción al obtener órdenes de WordPress', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return [];
        }
    }

    /**
     * Sincroniza órdenes de WordPress con la base de datos local
     */
    public function syncOrders(): void
    {
        if (! $this->channel || ! $this->channel->key || ! $this->channel->secret || ! $this->channel->url) {
            return;
        }

        $wordpressOrders = $this->getOrders();

        foreach ($wordpressOrders as $wpOrder) {
            $order = Order::where('company_id', $this->channel->company_id)
                ->where('number', $wpOrder['number'])
                ->first();

            $status = $this->mapWordPressStatus($wpOrder['status']);

            if ($order) {
                $order->update([
                    'date' => $wpOrder['date_created'],
                    'status' => $status,
                    'channel_id' => $this->channel->id,
                ]);
            } else {
                $order = Order::create([
                    'company_id' => $this->channel->company_id,
                    'channel_id' => $this->channel->id,
                    'number' => $wpOrder['number'],
                    'date' => $wpOrder['date_created'],
                    'status' => $status,
                ]);
            }

            $this->syncOrderItems($order, $wpOrder['line_items'] ?? []);
        }
    }

    /**
     * Sincroniza los detalles de una orden
     */
    private function syncOrderItems(Order $order, array $lineItems): void
    {
        $order->items()->delete();

        foreach ($lineItems as $lineItem) {
            $product = Product::where('company_id', $this->channel->company_id)
                ->where('sku_part', $lineItem['sku'])
                ->first();

            if (! $product) {
                $product = Product::create([
                    'company_id' => $this->channel->company_id,
                    'channel_id' => $this->channel->id,
                    'name' => $lineItem['name'],
                    'sku_part' => $lineItem['sku'],
                    'price' => $lineItem['price'],
                ]);
            }

            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $product->id,
                'quantity' => $lineItem['quantity'],
                'total' => $lineItem['total'],
            ]);
        }
    }

    /**
     * Mapea el estado de WordPress a los estados locales
     */
    private function mapWordPressStatus(string $wpStatus): string
    {
        return match ($wpStatus) {
            'on-hold' => \App\Models\Sale\Order::STATUS_ON_HOLD,
            'pending' => \App\Models\Sale\Order::STATUS_PENDING,
            'processing' => \App\Models\Sale\Order::STATUS_PROCESSING,
            'completed' => \App\Models\Sale\Order::STATUS_COMPLETED,
            'cancelled' => \App\Models\Sale\Order::STATUS_CANCELLED,
            'refunded' => \App\Models\Sale\Order::STATUS_REFUNDED,
            'failed' => \App\Models\Sale\Order::STATUS_FAILED,
            'checkout-draft' => \App\Models\Sale\Order::STATUS_CHECKOUT_DRAFT,
            default => \App\Models\Sale\Order::STATUS_PENDING,
        };
    }
}
