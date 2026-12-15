-- Adds a language setting for users and servers.
-- 'en' = English, 'ar' = Arabic. Existing rows default to English.

ALTER TABLE users   ADD COLUMN IF NOT EXISTS language VARCHAR(2) NOT NULL DEFAULT 'en';
ALTER TABLE servers ADD COLUMN IF NOT EXISTS language VARCHAR(2) NOT NULL DEFAULT 'en';
