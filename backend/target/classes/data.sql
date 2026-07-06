-- Seed Roles
INSERT IGNORE INTO roles (id, name, description, created_at) VALUES
(1, 'SUPER_ADMIN', 'Full system access', NOW()),
(2, 'ADMIN', 'Tenant administration access', NOW()),
(3, 'SUPPORT_MANAGER', 'Manage support team and operations', NOW()),
(4, 'SUPPORT_AGENT', 'Handle tickets and customer interactions', NOW()),
(5, 'CUSTOMER', 'End user with basic access', NOW());

-- Seed Demo Tenant
INSERT IGNORE INTO tenants (id, tenant_id, name, description, active, plan, created_at, updated_at) VALUES
(1, 'demo', 'Demo Company', 'Demo tenant for evaluation', true, 'enterprise', NOW(), NOW());

-- Seed Demo Users (password: "password123" - BCrypt encoded)
INSERT IGNORE INTO users (id, name, email, password, active, tenant_id, created_at, updated_at) VALUES
(1, 'Admin User', 'admin@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', true, 1, NOW(), NOW()),
(2, 'Support Agent', 'agent@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', true, 1, NOW(), NOW()),
(3, 'John Customer', 'john@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', true, 1, NOW(), NOW());

-- Assign Roles
INSERT IGNORE INTO user_roles (user_id, role_id) VALUES
(1, 2),  -- Admin
(2, 4),  -- Support Agent
(3, 5);  -- Customer

-- Seed Sample Tickets
INSERT IGNORE INTO tickets (id, ticket_id, title, description, priority, category, status, tenant_id, customer_id, assignee_id, created_at, updated_at) VALUES
(1, 'TKT-00001', 'Login issue after password reset', 'Unable to login after resetting password. Getting "invalid credentials" error.', 'HIGH', 'ACCOUNT', 'IN_PROGRESS', 1, 3, 2, NOW(), NOW()),
(2, 'TKT-00002', 'Payment not processing', 'Credit card payment keeps failing with error code 5002.', 'CRITICAL', 'BILLING', 'OPEN', 1, 3, NULL, NOW(), NOW()),
(3, 'TKT-00003', 'Feature request: Dark mode', 'Would like to have a dark mode option in the settings.', 'LOW', 'FEATURE_REQUEST', 'RESOLVED', 1, 3, 2, NOW(), NOW());

-- Seed Sample FAQs
INSERT IGNORE INTO faqs (id, question, answer, category, language, view_count, helpful_count, not_helpful_count, tenant_id, created_at, updated_at) VALUES
(1, 'How do I reset my password?', 'Go to the login page and click "Forgot Password". Enter your email and follow the instructions sent to your inbox.', 'Account', 'en', 1523, 1245, 45, 1, NOW(), NOW()),
(2, 'How can I update my billing information?', 'Navigate to Settings > Billing to update your payment methods and billing address.', 'Billing', 'en', 892, 756, 23, 1, NOW(), NOW()),
(3, 'What file formats are supported?', 'We support PDF, DOCX, TXT, PNG, JPG, and CSV files with a maximum size of 50MB.', 'Technical', 'en', 567, 489, 12, 1, NOW(), NOW());

-- Seed AI Provider
INSERT IGNORE INTO ai_providers (id, name, provider, api_key, model, temperature, max_tokens, active, primary_provider, tenant_id, created_at, updated_at) VALUES
(1, 'Default OpenAI', 'openai', 'sk-placeholder', 'gpt-4', 0.7, 2000, true, true, 1, NOW(), NOW());
