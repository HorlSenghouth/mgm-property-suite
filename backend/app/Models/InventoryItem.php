<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class InventoryItem extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'name',
        'category',
        'qty',
        'min_stock',
        'unit_cost',
        'status',
        'max_cap',
    ];

    protected $casts = [
        'qty' => 'integer',
        'unit_cost' => 'float',
        'max_cap' => 'integer',
    ];
}
