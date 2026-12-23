<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class KitchenCard extends Model
{
    use HasFactory;

    protected $fillable = [
        'table_id',
        'server',
        'status',
        'items',
    ];

    protected $casts = [
        'items' => 'array',
    ];
}
