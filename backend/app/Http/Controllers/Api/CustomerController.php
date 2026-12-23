<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index()
    {
        return response()->json(Customer::orderBy('name')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
            'vip' => 'nullable|boolean',
            'last_room' => 'nullable|string',
        ]);

        $validated['id'] = 'c-' . (Customer::count() + 1);
        $validated['vip'] = $validated['vip'] ?? false;
        $validated['total_visits'] = 1;
        $validated['total_spent'] = '$0';

        $customer = Customer::create($validated);
        return response()->json($customer, 201);
    }

    public function show(string $id)
    {
        $customer = Customer::findOrFail($id);
        return response()->json($customer);
    }

    public function update(Request $request, string $id)
    {
        $customer = Customer::findOrFail($id);
        $customer->update($request->all());

        return response()->json($customer);
    }

    public function destroy(string $id)
    {
        $customer = Customer::findOrFail($id);
        $customer->delete();

        return response()->json(['message' => 'Customer removed']);
    }
}
