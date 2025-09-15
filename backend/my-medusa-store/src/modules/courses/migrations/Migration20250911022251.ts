import { Migration } from '@mikro-orm/migrations';

export class Migration20250911022251 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "course" add column if not exists "category" text null, add column if not exists "price" integer not null default 0, add column if not exists "duration_minutes" integer null, add column if not exists "total_students" integer not null default 0, add column if not exists "total_revenue" integer not null default 0, add column if not exists "rating" integer null, add column if not exists "total_ratings" integer not null default 0;`);

    this.addSql(`alter table if exists "course_lesson" add column if not exists "description" text null;`);
    this.addSql(`alter table if exists "course_lesson" alter column "duration_minutes" drop default;`);
    this.addSql(`alter table if exists "course_lesson" alter column "duration_minutes" type integer using ("duration_minutes"::integer);`);
    this.addSql(`alter table if exists "course_lesson" alter column "duration_minutes" drop not null;`);

    this.addSql(`alter table if exists "course_section" add column if not exists "description" text null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "course" drop column if exists "category", drop column if exists "price", drop column if exists "duration_minutes", drop column if exists "total_students", drop column if exists "total_revenue", drop column if exists "rating", drop column if exists "total_ratings";`);

    this.addSql(`alter table if exists "course_lesson" drop column if exists "description";`);

    this.addSql(`alter table if exists "course_lesson" alter column "duration_minutes" type integer using ("duration_minutes"::integer);`);
    this.addSql(`alter table if exists "course_lesson" alter column "duration_minutes" set default 0;`);
    this.addSql(`alter table if exists "course_lesson" alter column "duration_minutes" set not null;`);

    this.addSql(`alter table if exists "course_section" drop column if exists "description";`);
  }

}
