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
        Schema::create('configuration_channels', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->unique('id');
            $table->enum('type', ['woocommerce', 'shopify'])->default('woocommerce');
            $table->string('url')->nullable();
            $table->string('key')->nullable();
            $table->string('secret')->nullable();
            $table->boolean('is_active')->default(false);
            $table->foreignUuid('company_id')->constrained('configuration_companies')->cascadeOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('configuration_channels');
    }
};
