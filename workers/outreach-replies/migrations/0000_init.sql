CREATE TABLE `digest` (
	`day` text PRIMARY KEY NOT NULL,
	`sent_at` integer NOT NULL,
	`new_messages` integer NOT NULL,
	`email_id` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `inbound_message` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`message_id` text NOT NULL,
	`received_at` integer NOT NULL,
	`envelope_from` text NOT NULL,
	`from_address` text NOT NULL,
	`recipient` text NOT NULL,
	`subject` text NOT NULL,
	`snippet` text NOT NULL,
	`label` text NOT NULL,
	`contact_email` text,
	`test_id` text,
	`digested_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `inbound_message_message_id_unique` ON `inbound_message` (`message_id`);--> statement-breakpoint
CREATE INDEX `inbound_message_digested_at_idx` ON `inbound_message` (`digested_at`);--> statement-breakpoint
CREATE INDEX `inbound_message_contact_idx` ON `inbound_message` (`contact_email`);--> statement-breakpoint
CREATE TABLE `send` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`test_id` text NOT NULL,
	`contact_email` text NOT NULL,
	`business` text,
	`template` text NOT NULL,
	`sent_at` integer NOT NULL,
	`message_id` text,
	`status` text DEFAULT 'sent' NOT NULL,
	`source` text DEFAULT 'manual' NOT NULL,
	`created_at` integer DEFAULT (unixepoch() * 1000) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `send_test_contact_template_unique` ON `send` (`test_id`,`contact_email`,`template`);--> statement-breakpoint
CREATE INDEX `send_contact_idx` ON `send` (`contact_email`);--> statement-breakpoint
CREATE INDEX `send_sent_at_idx` ON `send` (`sent_at`);--> statement-breakpoint
CREATE TABLE `suppression` (
	`email` text PRIMARY KEY NOT NULL,
	`reason` text NOT NULL,
	`source_message_id` text,
	`created_at` integer NOT NULL
);
