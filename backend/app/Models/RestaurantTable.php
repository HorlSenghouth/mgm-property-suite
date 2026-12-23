<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RestaurantTable extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'name',
        'server',
        'item_count',
        'total',
        'status',
        'bill_open',
        'items',
    ];

    protected $casts = [
        'item_count' => 'integer',
        'total' => 'float',
        'bill_open' => 'boolean',
        'items' => 'array',
    ];
}
