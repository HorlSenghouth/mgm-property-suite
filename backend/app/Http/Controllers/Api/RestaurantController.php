<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RestaurantTable;
use App\Models\MenuItem;
use App\Models\RestaurantOrder;
use App\Models\KitchenCard;
use App\Models\VoidLog;
use Illuminate\Http\Request;

class RestaurantController extends Controller
{
    // ==========================================
    // TABLES
    // ==========================================
    public function getTables()
    {
        return response()->json(RestaurantTable::orderBy('id')->get());
    }

    public function storeTable(Request $request)
    {
        $validated = $request->validate([
            'id' => 'required|string|unique:restaurant_tables,id',
            'name' => 'nullable|string',
            'server' => 'nullable|string',
        ]);

        $table = RestaurantTable::create([
            'id' => $validated['id'],
            'name' => $validated['name'] ?? $validated['id'],
            'server' => $validated['server'] ?? 'Unassigned',
            'item_count' => 0,
            'total' => 0,
            'status' => 'Available',
            'bill_open' => false,
            'items' => [],
        ]);

        return response()->json($table, 201);
    }

    public function updateTable(Request $request, string $id)
    {
        $table = RestaurantTable::findOrFail($id);
        $table->update($request->all());

        return response()->json($table);
    }

    public function settleTableBill(Request $request, string $id)
    {
        $table = RestaurantTable::findOrFail($id);
        $paidTotal = $table->total;

        $table->update([
            'status' => 'Available',
            'server' => 'Unassigned',
            'item_count' => 0,
            'total' => 0,
            'bill_open' => false,
            'items' => [],
        ]);

        KitchenCard::where('table_id', $id)->delete();

        return response()->json([
            'table' => $table,
            'settled_amount' => $paidTotal,
            'message' => "Table {$id} settled successfully"
        ]);
    }

    public function voidTableBill(Request $request, string $id)
    {
        $table = RestaurantTable::findOrFail($id);
        $reason = $request->input('reason', 'Manager Void');
        $server = $request->input('server', $table->server ?: 'Admin');

        $voidLog = VoidLog::create([
            'id' => 'v-' . time() . '-' . rand(10, 99),
            'table' => $table->id,
            'item' => 'Entire Order (' . count($table->items ?? []) . ' items)',
            'amount' => '$' . number_format($table->total, 2),
            'reason' => $reason,
            'server' => $server,
            'time' => now()->format('d M Y, H:i'),
        ]);

        $table->update([
            'status' => 'Available',
            'server' => 'Unassigned',
            'item_count' => 0,
            'total' => 0,
            'bill_open' => false,
            'items' => [],
        ]);

        KitchenCard::where('table_id', $id)->delete();

        return response()->json([
            'table' => $table,
            'void_log' => $voidLog,
            'message' => "Table {$id} order voided"
        ]);
    }

    // ==========================================
    // MENU ITEMS
    // ==========================================
    public function getMenuItems()
    {
        return response()->json(MenuItem::orderBy('name')->get());
    }

    public function storeMenuItem(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'category' => 'required|string',
            'price' => 'required|numeric',
            'prep_time' => 'nullable|string',
        ]);

        $validated['id'] = 'm' . (MenuItem::count() + 1);
        $validated['orders'] = 0;
        $validated['revenue'] = 0;
        $validated['prep_time'] = $validated['prep_time'] ?? '10m';

        $item = MenuItem::create($validated);
        return response()->json($item, 201);
    }

    public function updateMenuItem(Request $request, string $id)
    {
        $item = MenuItem::findOrFail($id);
        $item->update($request->all());

        return response()->json($item);
    }

    public function destroyMenuItem(string $id)
    {
        $item = MenuItem::findOrFail($id);
        $item->delete();

        return response()->json(['message' => 'Menu item deleted']);
    }

    // ==========================================
    // ORDERS & KITCHEN
    // ==========================================
    public function getOrders()
    {
        return response()->json(RestaurantOrder::orderBy('created_at', 'desc')->get());
    }

    public function storeOrder(Request $request)
    {
        $validated = $request->validate([
            'table' => 'required|string',
            'items' => 'required|array',
            'notes' => 'nullable|string',
        ]);

        $table = RestaurantTable::find($validated['table']);
        $newKitchenOrders = [];

        foreach ($validated['items'] as $item) {
            $order = RestaurantOrder::create([
                'id' => 'K-' . rand(100, 999),
                'item' => $item['name'],
                'table' => $validated['table'],
                'time' => 'Just now',
                'status' => 'cooking',
                'price' => $item['price'] ?? 0,
                'notes' => $validated['notes'] ?? '',
            ]);
            $newKitchenOrders[] = $order;

            // Increment orders count for menu item
            $menu = MenuItem::where('name', $item['name'])->first();
            if ($menu) {
                $qty = $item['qty'] ?? 1;
                $menu->increment('orders', $qty);
                $menu->increment('revenue', $menu->price * $qty);
            }
        }

        // Update or create kitchen card
        $cardItems = array_map(function ($it) {
            return ['qty' => $it['qty'] ?? 1, 'name' => $it['name']];
        }, $validated['items']);

        KitchenCard::create([
            'table_id' => $validated['table'],
            'server' => $table ? $table->server : 'Server',
            'status' => 'Cooking',
            'items' => $cardItems,
        ]);

        // Update table if found
        if ($table) {
            $existingItems = $table->items ?? [];
            $mergedItems = array_merge($existingItems, $validated['items']);
            $totalAmount = array_reduce($mergedItems, function ($acc, $it) {
                return $acc + (($it['price'] ?? 0) * ($it['qty'] ?? 1));
            }, 0);

            $table->update([
                'status' => 'Cooking',
                'items' => $mergedItems,
                'item_count' => count($mergedItems),
                'total' => $totalAmount,
            ]);
        }

        return response()->json([
            'orders' => $newKitchenOrders,
            'table' => $table,
            'message' => 'Orders created and sent to kitchen'
        ], 201);
    }

    public function updateOrderStatus(Request $request, string $id)
    {
        $order = RestaurantOrder::findOrFail($id);
        $order->status = $request->input('status', 'ready');
        $order->save();

        return response()->json($order);
    }

    public function getKitchenCards()
    {
        return response()->json(KitchenCard::orderBy('created_at', 'desc')->get());
    }

    public function getVoidLogs()
    {
        return response()->json(VoidLog::orderBy('created_at', 'desc')->get());
    }
}
