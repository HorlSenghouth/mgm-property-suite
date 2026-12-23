<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Room extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'number',
        'type',
        'floor',
        'price',
        'status',
        'guest',
        'phone',
        'email',
        'dates',
        'check_in',
        'check_out',
        'deposit',
        'total',
        'payment_method',
        'notes',
    ];

    protected $casts = [
        'floor' => 'integer',
        'price' => 'float',
        'deposit' => 'float',
        'total' => 'float',
    ];
}
