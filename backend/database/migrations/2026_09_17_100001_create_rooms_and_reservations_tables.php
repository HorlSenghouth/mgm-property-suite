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
        Schema::create('rooms', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "101", "102"
            $table->string('number');
            $table->string('type'); // Standard, Deluxe, Suite
            $table->integer('floor')->default(1);
            $table->decimal('price', 10, 2)->default(0);
            $table->string('status')->default('available'); // available, occupied, reserved, cleaning, maintenance
            $table->string('guest')->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->string('dates')->nullable();
            $table->string('check_in')->nullable();
            $table->string('check_out')->nullable();
            $table->decimal('deposit', 10, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->string('payment_method')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        Schema::create('reservations', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "res-1"
            $table->string('initials')->nullable();
            $table->string('guest');
            $table->string('phone')->nullable();
            $table->string('resource_type')->default('room'); // room, table
            $table->string('resource'); // "Deluxe 102", "Table T-08"
            $table->string('check_in')->nullable();
            $table->string('check_out')->nullable();
            $table->decimal('paid', 10, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->string('payment_method')->nullable();
            $table->string('status')->default('Confirmed'); // Confirmed, Pending Deposit, Overdue, Checked Out
            $table->timestamps();
        });

        Schema::create('activity_logs', function (Blueprint $table) {
            $table->string('id')->primary(); // e.g. "log-1"
            $table->string('type')->default('booking'); // booking, checkin, checkout, maintenance
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('timestamp')->nullable();
            $table->string('icon_type')->default('confirmed');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
        Schema::dropIfExists('reservations');
        Schema::dropIfExists('rooms');
    }
};
