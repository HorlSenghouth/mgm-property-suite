<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'initials',
        'guest',
        'phone',
        'resource_type',
        'resource',
        'check_in',
        'check_out',
        'paid',
        'total',
        'payment_method',
        'status',
    ];

    protected $casts = [
        'paid' => 'float',
        'total' => 'float',
    ];
}
