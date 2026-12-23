<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Expense;
use Illuminate\Http\Request;

class ExpenseController extends Controller
{
    public function index()
    {
        return response()->json(Expense::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'category' => 'required|string',
            'amount' => 'required|numeric',
            'date' => 'nullable|string',
            'authorized_by' => 'nullable|string',
        ]);

        $validated['id'] = 'exp-' . (Expense::count() + 1);
        $validated['date'] = $validated['date'] ?? now()->format('d M Y');
        $validated['authorized_by'] = $validated['authorized_by'] ?? 'General Manager';

        $expense = Expense::create($validated);
        return response()->json($expense, 201);
    }

    public function destroy(string $id)
    {
        $expense = Expense::findOrFail($id);
        $expense->delete();

        return response()->json(['message' => 'Expense deleted']);
    }
}
