
-- 1. Find events with fewer than 100 seats
SELECT *
FROM events
WHERE seats < 100;

-- 2. Find users whose email contains 'example'
SELECT *
FROM users
WHERE email ILIKE '%example%';

-- 3. Display each event with its RSVP count
SELECT
    e.title,
    COUNT(r.id) AS total_rsvps
FROM events e
LEFT JOIN rsvps r ON r.event_id = e.id
GROUP BY e.id
ORDER BY total_rsvps DESC;

-- 4. Find events scheduled after December 15, 2026
SELECT *
FROM events
WHERE event_date > '2026-12-15';

-- 5. Find users who have not registered for any event
SELECT u.id, u.name, u.email
FROM users u
LEFT JOIN rsvps r ON r.user_id = u.id
WHERE r.id IS NULL;
