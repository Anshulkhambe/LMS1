-- Migration script to add tenant_id column to class_batch table
-- Run this script on your MySQL database

ALTER TABLE class_batch 
ADD COLUMN tenant_id BIGINT NOT NULL DEFAULT 1;

-- Add index for better query performance
CREATE INDEX idx_class_batch_tenant_id ON class_batch(tenant_id);

-- Update existing records to have a default tenant_id (adjust as needed)
-- UPDATE class_batch SET tenant_id = 1 WHERE tenant_id IS NULL;

-- Optional: Add foreign key constraint if you have a tenant table
-- ALTER TABLE class_batch 
-- ADD CONSTRAINT fk_class_batch_tenant 
-- FOREIGN KEY (tenant_id) REFERENCES tenant(id);
