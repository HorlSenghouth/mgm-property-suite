<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\RoomController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\ActivityLogController;
use App\Http\Controllers\Api\RestaurantController;
use App\Http\Controllers\Api\InventoryController;
use App\Http\Controllers\Api\StaffController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\ExpenseController;
use App\Http\Controllers\Api\SettingController;
use App\Http\Controllers\Api\DashboardController;

// Health & connectivity check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'MGM Property Suite Laravel API',
        'php_version' => PHP_VERSION,
        'timestamp' => now()->toIso8601String(),
    ]);
});

// Dashboard metrics
Route::get('/dashboard/summary', [DashboardController::class, 'summary']);

// Rooms
Route::post('/rooms/{id}/checkout', [RoomController::class, 'checkOut']);
Route::post('/rooms/{id}/toggle-maintenance', [RoomController::class, 'toggleMaintenance']);
Route::apiResource('rooms', RoomController::class);

// Reservations
Route::apiResource('reservations', ReservationController::class);

// Activity Logs
Route::get('/logs', [ActivityLogController::class, 'index']);
Route::post('/logs', [ActivityLogController::class, 'store']);

// Restaurant
Route::get('/tables', [RestaurantController::class, 'getTables']);
Route::post('/tables', [RestaurantController::class, 'storeTable']);
Route::put('/tables/{id}', [RestaurantController::class, 'updateTable']);
Route::post('/tables/{id}/settle', [RestaurantController::class, 'settleTableBill']);
Route::post('/tables/{id}/void', [RestaurantController::class, 'voidTableBill']);

Route::get('/menu-items', [RestaurantController::class, 'getMenuItems']);
Route::post('/menu-items', [RestaurantController::class, 'storeMenuItem']);
Route::put('/menu-items/{id}', [RestaurantController::class, 'updateMenuItem']);
Route::delete('/menu-items/{id}', [RestaurantController::class, 'destroyMenuItem']);

Route::get('/orders', [RestaurantController::class, 'getOrders']);
Route::post('/orders', [RestaurantController::class, 'storeOrder']);
Route::patch('/orders/{id}/status', [RestaurantController::class, 'updateOrderStatus']);

Route::get('/kitchen-cards', [RestaurantController::class, 'getKitchenCards']);
Route::get('/void-logs', [RestaurantController::class, 'getVoidLogs']);

// Inventory
Route::post('/inventory/{id}/adjust', [InventoryController::class, 'adjustStock']);
Route::apiResource('inventory', InventoryController::class);

// Staff & Payroll
Route::apiResource('staff', StaffController::class);

// Customers
Route::apiResource('customers', CustomerController::class);

// Expenses & Accounting
Route::apiResource('expenses', ExpenseController::class);

// Settings
Route::get('/settings', [SettingController::class, 'getSettings']);
Route::put('/settings', [SettingController::class, 'updateSettings']);
