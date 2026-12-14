ALTER TABLE `inbound_message` ADD `sender_verified` integer DEFAULT false NOT NULL;--> statement-breakpoint
CREATE INDEX `inbound_message_received_at_idx` ON `inbound_message` (`received_at`);