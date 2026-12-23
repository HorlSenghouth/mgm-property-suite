<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InventoryItem;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $query = InventoryItem::query();

        if ($request->has('category') && $request->category !== 'All') {
            $query->where('category', $request->category);
        }

        if ($request->has('status') && $request->status !== 'All') {
            $query->where('status', $request->status);
        }

        return response()->json($query->orderBy('name')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'id' => 'nullable|string',
            'name' => 'required|string',
            'category' => 'required|string',
            'qty' => 'required|integer',
            'min_stock' => 'required|string',
            'unit_cost' => 'required|numeric',
            'max_cap' => 'nullable|integer',
        ]);

        if (empty($validated['id'])) {
            $count = InventoryItem::count() + 1;
            $validated['id'] = 'INV-' . str_pad($count, 3, '0', STR_PAD_LEFT);
        }

        $qty = $validated['qty'];
        $maxCap = $validated['max_cap'] ?? 100;
        $status = 'In Stock';
        if ($qty <= 5) {
            $status = 'Critical';
        } elseif ($qty <= 15) {
            $status = 'Low Stock';
        }

        $validated['status'] = $status;
        $validated['max_cap'] = $maxCap;

        $item = InventoryItem::create($validated);
        return response()->json($item, 201);
    }

    public function show(string $id)
    {
        $item = InventoryItem::findOrFail($id);
        return response()->json($item);
    }

    public function update(Request $request, string $id)
    {
        $item = InventoryItem::findOrFail($id);
        $item->update($request->all());

        return response()->json($item);
    }

    public function adjustStock(Request $request, string $id)
    {
        $item = InventoryItem::findOrFail($id);
        $delta = (int) $request->input('delta', 0);

        $newQty = max(0, $item->qty + $delta);
        $status = 'In Stock';
        if ($newQty <= 5) {
            $status = 'Critical';
        } elseif ($newQty <= 15) {
            $status = 'Low Stock';
        }

        $item->qty = $newQty;
        $item->status = $status;
        $item->save();

        return response()->json($item);
    }

    public function destroy(string $id)
    {
        $item = InventoryItem::findOrFail($id);
        $item->delete();

        return response()->json(['message' => 'Item removed from inventory']);
    }
}
