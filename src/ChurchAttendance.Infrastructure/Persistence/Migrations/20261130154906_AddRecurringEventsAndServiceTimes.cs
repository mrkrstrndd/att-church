using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ChurchAttendance.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddRecurringEventsAndServiceTimes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_event_days_event_id_event_date",
                table: "event_days");

            migrationBuilder.AddColumn<Guid>(
                name: "recurring_event_id",
                table: "events",
                type: "uuid",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "service_number",
                table: "event_days",
                type: "integer",
                nullable: false,
                defaultValue: 1);

            migrationBuilder.AddColumn<TimeOnly>(
                name: "start_time",
                table: "event_days",
                type: "time without time zone",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "ix_events_recurring_event",
                table: "events",
                column: "recurring_event_id");

            migrationBuilder.CreateIndex(
                name: "IX_event_days_event_id_event_date_service_number",
                table: "event_days",
                columns: new[] { "event_id", "event_date", "service_number" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "ix_events_recurring_event",
                table: "events");

            migrationBuilder.DropIndex(
                name: "IX_event_days_event_id_event_date_service_number",
                table: "event_days");

            migrationBuilder.DropColumn(
                name: "recurring_event_id",
                table: "events");

            migrationBuilder.DropColumn(
                name: "service_number",
                table: "event_days");

            migrationBuilder.DropColumn(
                name: "start_time",
                table: "event_days");

            migrationBuilder.CreateIndex(
                name: "IX_event_days_event_id_event_date",
                table: "event_days",
                columns: new[] { "event_id", "event_date" },
                unique: true);
        }
    }
}
