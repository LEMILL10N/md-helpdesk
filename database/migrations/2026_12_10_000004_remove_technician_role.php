<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (Schema::hasColumn('tickets', 'technician_id')) {
            DB::table('tickets')->update(['technician_id' => null]);
            Schema::table('tickets', function (Blueprint $table) {
                $table->dropForeign(['technician_id']);
                $table->dropColumn('technician_id');
            });
        }

        DB::table('users')->where('role', 'technician')->update(['role' => 'employee']);

        if (DB::getDriverName() !== 'sqlite') {
            Schema::table('users', function (Blueprint $table) {
                $table->enum('role', ['employee', 'admin'])->default('employee')->change();
            });
        }
    }

    public function down(): void
    {
        // Technician accounts are intentionally not restored.
    }
};
