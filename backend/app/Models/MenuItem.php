<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MenuItem extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'name',
        'category',
        'price',
        'orders',
        'revenue',
        'prep_time',
    ];

    protected $casts = [
        'price' => 'float',
        'orders' => 'integer',
        'revenue' => 'float',
    ];
}
