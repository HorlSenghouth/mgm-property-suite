<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    public function index(Request $request)
    {
        $query = Room::query();

        if ($request->has('floor')) {
            $query->where('floor', $request->floor);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        return response()->json($query->orderBy('number')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'number' => 'required|string',
            'type' => 'required|string',
            'floor' => 'required|integer',
            'price' => 'required|numeric',
            'status' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        $validated['id'] = $validated['number'];
        $validated['status'] = $validated['status'] ?? 'available';

        $room = Room::create($validated);

        ActivityLog::create([
            'id' => 'log-' . uniqid(),
            'type' => 'system',
            'title' => 'Room Created',
            'description' => "Room {$room->number} ({$room->type}) added",
            'timestamp' => now()->format('d M Y, H:i'),
            'icon_type' => 'confirmed'
        ]);

        return response()->json($room, 201);
    }

    public function show(string $id)
    {
        $room = Room::findOrFail($id);
        return response()->json($room);
    }

    public function update(Request $request, string $id)
    {
        $room = Room::findOrFail($id);
        $room->update($request->all());

        return response()->json($room);
    }

    public function destroy(string $id)
    {
        $room = Room::findOrFail($id);
        $room->delete();

        return response()->json(['message' => 'Room deleted successfully']);
    }

    public function checkOut(string $id)
    {
        $room = Room::findOrFail($id);
        $previousGuest = $room->guest;

        $room->update([
            'status' => 'cleaning',
            'guest' => null,
            'phone' => '',
            'email' => '',
            'dates' => '',
            'check_in' => '',
            'check_out' => '',
            'deposit' => 0,
            'total' => 0,
            'payment_method' => null,
        ]);

        ActivityLog::create([
            'id' => 'log-' . uniqid(),
            'type' => 'checkout',
            'title' => 'Guest checked out',
            'description' => "{$previousGuest} · Room {$room->number}",
            'timestamp' => now()->format('d M Y, H:i'),
            'icon_type' => 'checkout'
        ]);

        return response()->json($room);
    }

    public function toggleMaintenance(Request $request, string $id)
    {
        $room = Room::findOrFail($id);
        $isMaintenance = $room->status === 'maintenance';

        $room->status = $isMaintenance ? 'available' : 'maintenance';
        if ($request->has('notes')) {
            $room->notes = $request->notes;
        }
        $room->save();

        ActivityLog::create([
            'id' => 'log-' . uniqid(),
            'type' => 'maintenance',
            'title' => $room->status === 'maintenance' ? 'Room marked under maintenance' : 'Room released from maintenance',
            'description' => "Room {$room->number}" . ($room->notes ? " · {$room->notes}" : ''),
            'timestamp' => now()->format('d M Y, H:i'),
            'icon_type' => 'maintenance'
        ]);

        return response()->json($room);
    }
}
