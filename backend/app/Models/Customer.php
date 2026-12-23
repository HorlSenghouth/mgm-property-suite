<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use HasFactory;

    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'name',
        'email',
        'phone',
        'vip',
        'total_visits',
        'total_spent',
        'last_room',
    ];

    protected $casts = [
        'vip' => 'boolean',
        'total_visits' => 'integer',
    ];
}
