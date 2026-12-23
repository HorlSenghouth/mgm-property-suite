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
        Schema::create('inventory_items', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "INV-001"
            $table->string('name');
            $table->string('category'); // Housekeeping, Toiletries, Kitchen, Bar
            $table->integer('qty')->default(0);
            $table->string('min_stock');
            $table->decimal('unit_cost', 10, 2)->default(0);
            $table->string('status')->default('In Stock'); // In Stock, Low Stock, Critical
            $table->integer('max_cap')->default(100);
            $table->timestamps();
        });

        Schema::create('staff', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "st-1"
            $table->string('initials');
            $table->string('name');
            $table->string('role');
            $table->integer('rating')->default(5);
            $table->string('status')->default('Active'); // Active, Leave, Off
            $table->string('shift');
            $table->decimal('salary', 10, 2)->default(0);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('staff');
        Schema::dropIfExists('inventory_items');
    }
};
