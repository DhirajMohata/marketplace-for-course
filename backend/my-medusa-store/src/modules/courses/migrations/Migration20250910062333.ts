import { Migration } from '@mikro-orm/migrations';

export class Migration20250910062333 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "course" ("id" text not null, "title" text not null, "subtitle" text null, "slug" text not null, "description" text null, "language" text null, "level" text null, "thumbnail_url" text null, "promo_video_url" text null, "status" text not null default 'draft', "product_id" text null, "instructor_id" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "course_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_course_deleted_at" ON "course" (deleted_at) WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "course_lesson" ("id" text not null, "section_id" text not null, "title" text not null, "type" text not null default 'video', "video_url" text null, "content_url" text null, "is_previewable" boolean not null default false, "duration_minutes" integer not null default 0, "order_index" integer not null default 0, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "course_lesson_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_course_lesson_deleted_at" ON "course_lesson" (deleted_at) WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "course_section" ("id" text not null, "course_id" text not null, "title" text not null, "order_index" integer not null default 0, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "course_section_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_course_section_deleted_at" ON "course_section" (deleted_at) WHERE deleted_at IS NULL;`);

    this.addSql(`create table if not exists "enrollment" ("id" text not null, "course_id" text not null, "customer_id" text not null, "order_id" text null, "status" text not null default 'active', "access_started_at" timestamptz null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "enrollment_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_enrollment_deleted_at" ON "enrollment" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "course" cascade;`);

    this.addSql(`drop table if exists "course_lesson" cascade;`);

    this.addSql(`drop table if exists "course_section" cascade;`);

    this.addSql(`drop table if exists "enrollment" cascade;`);
  }

}
