<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        DB::table('tickets')->whereIn('status', ['assigned', 'pending'])->update(['status' => 'in_progress']);
        DB::table('tickets')->where('status', 'closed')->update(['status' => 'resolved']);

        if (DB::getDriverName() !== 'sqlite') {
            Schema::table('tickets', function (Blueprint $table) {
                $table->enum('status', ['open', 'in_progress', 'resolved'])->default('open')->change();
            });
        }
    }

    public function down(): void
    {
        // Statuses are intentionally kept normalized when rolling back this data migration.
    }
};
