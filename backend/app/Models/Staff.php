<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Staff extends Model
{
    use HasFactory;

    protected $table = 'staff';
    protected $keyType = 'string';
    public $incrementing = false;

    protected $fillable = [
        'id',
        'initials',
        'name',
        'role',
        'rating',
        'status',
        'shift',
        'salary',
    ];

    protected $casts = [
        'rating' => 'integer',
        'salary' => 'float',
    ];
}
