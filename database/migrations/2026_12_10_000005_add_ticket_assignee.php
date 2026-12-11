<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (!Schema::hasColumn('tickets', 'assignee_id')) {
            Schema::table('tickets', function (Blueprint $table) {
                $table->foreignId('assignee_id')->nullable()->after('requester_id')->constrained('users')->nullOnDelete();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('tickets', 'assignee_id')) {
            Schema::table('tickets', function (Blueprint $table) {
                $table->dropForeign(['assignee_id']);
                $table->dropColumn('assignee_id');
            });
        }
    }
};
