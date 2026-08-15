-- Initial database schema for The Learning Collective LLC
CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) DEFAULT 'General',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed initial data
INSERT INTO items (title, description, category) VALUES
    ('Cloud Architecture Blueprint', 'Multi-tier Terraform deployment patterns for Microsoft Azure.', 'Cloud'),
    ('DevOps CI/CD Automation', 'Zero-downtime rolling container deployments with health probes.', 'DevOps'),
    ('Enterprise Data Security', 'End-to-end TLS encryption with Azure Key Vault secrets management.', 'Security')
ON CONFLICT DO NOTHING;
