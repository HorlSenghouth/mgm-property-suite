<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Staff;
use Illuminate\Http\Request;

class StaffController extends Controller
{
    public function index()
    {
        return response()->json(Staff::orderBy('name')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'role' => 'required|string',
            'salary' => 'required|numeric',
            'shift' => 'nullable|string',
            'status' => 'nullable|string',
            'rating' => 'nullable|integer',
        ]);

        $words = explode(' ', trim($validated['name']));
        $initials = '';
        foreach (array_slice($words, 0, 2) as $w) {
            $initials .= strtoupper(substr($w, 0, 1));
        }

        $validated['id'] = 'st-' . (Staff::count() + 1);
        $validated['initials'] = $initials ?: 'ST';
        $validated['status'] = $validated['status'] ?? 'Active';
        $validated['shift'] = $validated['shift'] ?? 'In: 08:00';
        $validated['rating'] = $validated['rating'] ?? 5;

        $staff = Staff::create($validated);
        return response()->json($staff, 201);
    }

    public function show(string $id)
    {
        $staff = Staff::findOrFail($id);
        return response()->json($staff);
    }

    public function update(Request $request, string $id)
    {
        $staff = Staff::findOrFail($id);
        $staff->update($request->all());

        return response()->json($staff);
    }

    public function destroy(string $id)
    {
        $staff = Staff::findOrFail($id);
        $staff->delete();

        return response()->json(['message' => 'Staff member removed']);
    }
}
