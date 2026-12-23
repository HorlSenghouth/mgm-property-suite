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
        Schema::create('customers', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "c-1"
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->boolean('vip')->default(false);
            $table->integer('total_visits')->default(1);
            $table->string('total_spent')->default('$0');
            $table->string('last_room')->nullable();
            $table->timestamps();
        });

        Schema::create('expenses', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "exp-1"
            $table->string('title');
            $table->string('category'); // Ingredients, Bar, Kitchen, Maintenance, etc.
            $table->decimal('amount', 10, 2)->default(0);
            $table->string('date');
            $table->string('authorized_by');
            $table->timestamps();
        });

        Schema::create('settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->json('value');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('settings');
        Schema::dropIfExists('expenses');
        Schema::dropIfExists('customers');
    }
};
