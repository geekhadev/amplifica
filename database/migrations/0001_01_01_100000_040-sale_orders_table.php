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
        Schema::create('sale_orders', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->unique('id');
            $table->string('number')->unique();
            $table->date('date');
            $table->enum('status', ['on-hold', 'pending', 'processing', 'completed', 'cancelled', 'refunded', 'failed', 'checkout-draft'])->default('pending');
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
        Schema::dropIfExists('sale_orders');
    }
};
