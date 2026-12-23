CREATE TABLE "credit_orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"org_id" text NOT NULL,
	"user_id" text NOT NULL,
	"pack_id" text NOT NULL,
	"pack_name" text NOT NULL,
	"credits" integer NOT NULL,
	"amount_minor" integer NOT NULL,
	"currency" text DEFAULT 'USD' NOT NULL,
	"provider" text DEFAULT 'oceanpayment' NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"provider_payment_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"paid_at" timestamp with time zone,
	CONSTRAINT "credit_orders_positive_values" CHECK ("credit_orders"."credits" > 0 AND "credit_orders"."amount_minor" > 0),
	CONSTRAINT "credit_orders_currency_check" CHECK ("credit_orders"."currency" = 'USD'),
	CONSTRAINT "credit_orders_status_check" CHECK ("credit_orders"."status" IN ('draft', 'pending', 'paid', 'cancelled')),
	CONSTRAINT "credit_orders_paid_check" CHECK (("credit_orders"."status" = 'paid' AND "credit_orders"."paid_at" IS NOT NULL AND "credit_orders"."provider_payment_id" IS NOT NULL) OR ("credit_orders"."status" <> 'paid' AND "credit_orders"."paid_at" IS NULL AND "credit_orders"."provider_payment_id" IS NULL))
);
--> statement-breakpoint
CREATE INDEX "credit_orders_org_created_idx" ON "credit_orders" USING btree ("org_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "credit_orders_org_draft_idx" ON "credit_orders" USING btree ("org_id","pack_id") WHERE "credit_orders"."status" = 'draft';--> statement-breakpoint
CREATE UNIQUE INDEX "credit_orders_provider_payment_idx" ON "credit_orders" USING btree ("provider","provider_payment_id");