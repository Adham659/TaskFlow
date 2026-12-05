CREATE INDEX idx_tasks_user_id
ON tasks(user_id);

CREATE INDEX idx_refresh_tokens_user_id
ON refresh_tokens(user_id);

CREATE INDEX idx_notifications_user_id
ON notifications(user_id);

CREATE INDEX idx_tickets_user_id
ON tickets(user_id);

CREATE INDEX idx_audit_logs_user_id
ON audit_logs(user_id);