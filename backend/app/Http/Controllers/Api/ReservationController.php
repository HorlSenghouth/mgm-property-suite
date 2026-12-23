<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Room;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class ReservationController extends Controller
{
    public function index(Request $request)
    {
        $query = Reservation::query();

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('resource_type')) {
            $query->where('resource_type', $request->resource_type);
        }

        return response()->json($query->orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'guest' => 'required|string',
            'phone' => 'nullable|string',
            'resource' => 'required|string',
            'resource_type' => 'nullable|string',
            'check_in' => 'required|string',
            'check_out' => 'required|string',
            'paid' => 'nullable|numeric',
            'total' => 'required|numeric',
            'payment_method' => 'nullable|string',
            'status' => 'nullable|string',
        ]);

        $words = explode(' ', trim($validated['guest']));
        $initials = '';
        foreach (array_slice($words, 0, 2) as $w) {
            $initials .= strtoupper(substr($w, 0, 1));
        }

        $validated['id'] = 'res-' . time() . '-' . rand(10, 99);
        $validated['initials'] = $initials ?: 'GU';
        $validated['resource_type'] = $validated['resource_type'] ?? 'room';
        $validated['status'] = $validated['status'] ?? 'Confirmed';
        $validated['paid'] = $validated['paid'] ?? 0;

        $reservation = Reservation::create($validated);

        // If resource is a room number (e.g. "Room 102" or "102"), update room status
        if ($validated['resource_type'] === 'room') {
            $roomNum = preg_replace('/[^0-9]/', '', $validated['resource']);
            if ($roomNum) {
                $room = Room::find($roomNum);
                if ($room) {
                    $room->update([
                        'status' => $validated['status'] === 'Confirmed' ? 'occupied' : 'reserved',
                        'guest' => $validated['guest'],
                        'phone' => $validated['phone'] ?? '',
                        'dates' => "{$validated['check_in']} → {$validated['check_out']}",
                        'check_in' => $validated['check_in'],
                        'check_out' => $validated['check_out'],
                        'deposit' => $validated['paid'],
                        'total' => $validated['total'],
                        'payment_method' => $validated['payment_method'] ?? 'Cash',
                    ]);
                }
            }
        }

        ActivityLog::create([
            'id' => 'log-' . uniqid(),
            'type' => 'booking',
            'title' => 'Booking confirmed',
            'description' => "{$reservation->guest} · {$reservation->resource}",
            'timestamp' => now()->format('d M Y, H:i'),
            'icon_type' => 'confirmed'
        ]);

        return response()->json($reservation, 201);
    }

    public function show(string $id)
    {
        $reservation = Reservation::findOrFail($id);
        return response()->json($reservation);
    }

    public function update(Request $request, string $id)
    {
        $reservation = Reservation::findOrFail($id);
        $reservation->update($request->all());

        return response()->json($reservation);
    }

    public function destroy(string $id)
    {
        $reservation = Reservation::findOrFail($id);
        $reservation->delete();

        return response()->json(['message' => 'Reservation cancelled successfully']);
    }
}
