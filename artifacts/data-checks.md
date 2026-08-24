# Data-layer reasoning

When a user sends a message to the agent, I'd expect a conversation record and message records for the user input and assistant response. A conversations table would likely have id, user_id or session_id, and created_at. A messages table would have id, conversation_id, role (user or assistant), content, and created_at.

Before signup, the conversation probably links to an anonymous session instead of a user_id. I saw a POST to /api/agent/ask-unauthenticated when sending a message, which supports that.

When a user creates an account, I'd expect a users row with id, email, password_hash, status, and created_at. I tested this manually: after chatting pre-login and signing up, the post-login screen showed a fresh onboarding flow (welcome message + interest picker) — no pre-login messages visible. So either anonymous chat isn't linked to the new user, or the UI starts a new conversation on signup.

## Verification SQL

```sql
-- 1. Confirm signup created a user
SELECT id, email, status, created_at
FROM users
WHERE email = :email;

-- 2. Confirm messages were stored for the conversation
SELECT id, role, content, created_at
FROM messages
WHERE conversation_id = :conversation_id
ORDER BY created_at;

-- 3. Messages without a valid conversation
SELECT m.id
FROM messages m
LEFT JOIN conversations c ON c.id = m.conversation_id
WHERE c.id IS NULL;
```

## Pipeline integrity check

Before sending message data to analytics, validate that each message has a valid conversation_id, role, and timestamp. Records with missing or invalid required fields should be rejected or flagged so they don't produce incorrect analytics counts.
