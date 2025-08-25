<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('store_products', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->unique('id');
            $table->string('name');
            $table->string('sku_part')->nullable();
            $table->decimal('price', 10, 2);
            $table->foreignUuid('company_id')->constrained('configuration_companies')->cascadeOnDelete();
            $table->foreignUuid('channel_id')->nullable()->constrained('configuration_channels')->nullOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('store_products');
    }
};
