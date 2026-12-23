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
        Schema::create('restaurant_tables', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "T-01"
            $table->string('name');
            $table->string('server')->default('Unassigned');
            $table->integer('item_count')->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->string('status')->default('Available'); // Available, Ordering, Cooking, Served, Ready Bill, Pay Later
            $table->boolean('bill_open')->default(false);
            $table->json('items')->nullable();
            $table->timestamps();
        });

        Schema::create('menu_items', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "m1"
            $table->string('name');
            $table->string('category'); // Mains, Starters, Desserts, Drinks
            $table->decimal('price', 10, 2)->default(0);
            $table->integer('orders')->default(0);
            $table->decimal('revenue', 10, 2)->default(0);
            $table->string('prep_time')->nullable();
            $table->timestamps();
        });

        Schema::create('restaurant_orders', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "K-041"
            $table->string('item');
            $table->string('table');
            $table->string('time')->nullable();
            $table->string('status')->default('cooking'); // cooking, ready, served, completed
            $table->decimal('price', 10, 2)->default(0);
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('kitchen_cards', function (Blueprint $table) {
            $table->id();
            $table->string('table_id');
            $table->string('server');
            $table->string('status')->default('Ordering');
            $table->json('items');
            $table->timestamps();
        });

        Schema::create('void_logs', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "v-1"
            $table->string('table');
            $table->string('item');
            $table->string('amount');
            $table->text('reason');
            $table->string('server');
            $table->string('time');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('void_logs');
        Schema::dropIfExists('kitchen_cards');
        Schema::dropIfExists('restaurant_orders');
        Schema::dropIfExists('menu_items');
        Schema::dropIfExists('restaurant_tables');
    }
};
