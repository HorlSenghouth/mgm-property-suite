<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class ActivityLogController extends Controller
{
    public function index()
    {
        return response()->json(ActivityLog::orderBy('created_at', 'desc')->take(50)->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|string',
            'title' => 'required|string',
            'description' => 'nullable|string',
            'icon_type' => 'nullable|string',
        ]);

        $validated['id'] = 'log-' . uniqid();
        $validated['timestamp'] = now()->format('d M Y, H:i');
        $validated['icon_type'] = $validated['icon_type'] ?? 'confirmed';

        $log = ActivityLog::create($validated);

        return response()->json($log, 201);
    }
}
