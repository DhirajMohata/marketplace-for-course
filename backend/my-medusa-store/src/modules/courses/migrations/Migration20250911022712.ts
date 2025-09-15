import { Migration } from '@mikro-orm/migrations';

export class Migration20250911022712 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "enrollment" add column if not exists "progress" integer not null default 0, add column if not exists "enrolled_at" timestamptz not null default 'now';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "enrollment" drop column if exists "progress", drop column if exists "enrolled_at";`);
  }

}
