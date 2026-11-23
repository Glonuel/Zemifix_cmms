-- Add the optional maintenance plan relation to work orders.
ALTER TABLE "work_orders"
ADD COLUMN "maintenancePlanId" UUID;

-- Preserve referential integrity when a work order references a maintenance plan.
ALTER TABLE "work_orders"
ADD CONSTRAINT "work_orders_maintenancePlanId_fkey"
FOREIGN KEY ("maintenancePlanId")
REFERENCES "maintenance_plans"("id")
ON DELETE SET NULL
ON UPDATE CASCADE;