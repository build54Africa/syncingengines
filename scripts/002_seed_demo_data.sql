-- Seed demo data for GigMate platform
-- Creates 4 demo workers with realistic job history

-- Insert demo users
INSERT INTO users (id, name, email, phone, trade, languages, location, is_demo) VALUES
('demo-user-1', 'Musa Kiprotich', 'musa@demo.gigmate.co.ke', '+254712345678', 'Boda Rider', ARRAY['English', 'Swahili'], 'Nairobi', true),
('demo-user-2', 'Grace Wanjiku', 'grace@demo.gigmate.co.ke', '+254723456789', 'House Cleaner', ARRAY['English', 'Swahili'], 'Kiambu', true),
('demo-user-3', 'James Otieno', 'james@demo.gigmate.co.ke', '+254734567890', 'Plumber', ARRAY['English', 'Swahili', 'Luo'], 'Kisumu', true),
('demo-user-4', 'Sarah Mutindi', 'sarah@demo.gigmate.co.ke', '+254745678901', 'Hair Stylist', ARRAY['English', 'Swahili'], 'Mombasa', true)
ON CONFLICT (email) DO NOTHING;

-- Insert demo jobs for Musa (Boda Rider) - 3 months of history
INSERT INTO jobs (user_id, job_type, title, description, amount, currency, status, started_at, completed_at, client_name, location, rating_token) VALUES
-- Recent jobs (this month)
('demo-user-1', 'Transport', 'Airport pickup', 'Pick up client from JKIA to Westlands', 1500.00, 'KES', 'completed', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days' + INTERVAL '45 minutes', 'John Kamau', 'Nairobi', 'rating-token-1'),
('demo-user-1', 'Transport', 'Hospital emergency', 'Rush patient to Kenyatta Hospital', 800.00, 'KES', 'completed', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days' + INTERVAL '25 minutes', 'Mary Njeri', 'Nairobi', 'rating-token-2'),
('demo-user-1', 'Transport', 'Shopping trip', 'Take client to Sarit Centre and back', 600.00, 'KES', 'completed', NOW() - INTERVAL '1 week', NOW() - INTERVAL '1 week' + INTERVAL '2 hours', 'Peter Mwangi', 'Nairobi', 'rating-token-3'),
('demo-user-1', 'Delivery', 'Document delivery', 'Deliver contracts to law firm in CBD', 400.00, 'KES', 'completed', NOW() - INTERVAL '10 days', NOW() - INTERVAL '10 days' + INTERVAL '30 minutes', 'Legal Associates Ltd', 'Nairobi', 'rating-token-4'),
-- Last month
('demo-user-1', 'Transport', 'Wedding transport', 'Transport wedding party to venue', 2000.00, 'KES', 'completed', NOW() - INTERVAL '1 month', NOW() - INTERVAL '1 month' + INTERVAL '3 hours', 'David Kiprop', 'Nairobi', 'rating-token-5'),
('demo-user-1', 'Transport', 'School pickup', 'Daily school runs for a week', 3500.00, 'KES', 'completed', NOW() - INTERVAL '1 month' - INTERVAL '1 week', NOW() - INTERVAL '1 month', 'Susan Wambui', 'Nairobi', 'rating-token-6'),
-- Two months ago
('demo-user-1', 'Delivery', 'Food delivery', 'Multiple food deliveries in Kilimani', 1200.00, 'KES', 'completed', NOW() - INTERVAL '2 months', NOW() - INTERVAL '2 months' + INTERVAL '4 hours', 'Various clients', 'Nairobi', 'rating-token-7');

-- Insert demo jobs for Grace (House Cleaner)
INSERT INTO jobs (user_id, job_type, title, description, amount, currency, status, started_at, completed_at, client_name, location, rating_token) VALUES
('demo-user-2', 'Cleaning', 'Deep house cleaning', 'Full house deep clean including windows', 3000.00, 'KES', 'completed', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days' + INTERVAL '6 hours', 'Mrs. Johnson', 'Kiambu', 'rating-token-8'),
('demo-user-2', 'Cleaning', 'Office cleaning', 'Weekly office maintenance cleaning', 2500.00, 'KES', 'completed', NOW() - INTERVAL '1 week', NOW() - INTERVAL '1 week' + INTERVAL '4 hours', 'TechHub Kenya', 'Nairobi', 'rating-token-9'),
('demo-user-2', 'Cleaning', 'Post-party cleanup', 'Clean up after birthday party', 1800.00, 'KES', 'completed', NOW() - INTERVAL '2 weeks', NOW() - INTERVAL '2 weeks' + INTERVAL '3 hours', 'Family Residence', 'Kiambu', 'rating-token-10');

-- Insert demo jobs for James (Plumber)
INSERT INTO jobs (user_id, job_type, title, description, amount, currency, status, started_at, completed_at, client_name, location, rating_token) VALUES
('demo-user-3', 'Plumbing', 'Pipe burst repair', 'Emergency pipe repair in kitchen', 4500.00, 'KES', 'completed', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day' + INTERVAL '3 hours', 'Robert Ochieng', 'Kisumu', 'rating-token-11'),
('demo-user-3', 'Plumbing', 'Bathroom renovation', 'Install new bathroom fixtures', 15000.00, 'KES', 'completed', NOW() - INTERVAL '1 week', NOW() - INTERVAL '4 days', 'New Apartments Ltd', 'Kisumu', 'rating-token-12'),
('demo-user-3', 'Plumbing', 'Drain unblocking', 'Clear blocked drainage system', 2000.00, 'KES', 'completed', NOW() - INTERVAL '2 weeks', NOW() - INTERVAL '2 weeks' + INTERVAL '2 hours', 'School Administration', 'Kisumu', 'rating-token-13');

-- Insert demo jobs for Sarah (Hair Stylist)
INSERT INTO jobs (user_id, job_type, title, description, amount, currency, status, started_at, completed_at, client_name, location, rating_token) VALUES
('demo-user-4', 'Beauty', 'Bridal hair styling', 'Wedding hair and makeup package', 8000.00, 'KES', 'completed', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days' + INTERVAL '4 hours', 'Bride & Party', 'Mombasa', 'rating-token-14'),
('demo-user-4', 'Beauty', 'Hair treatment', 'Deep conditioning and styling', 3500.00, 'KES', 'completed', NOW() - INTERVAL '1 week', NOW() - INTERVAL '1 week' + INTERVAL '2 hours', 'Regular Client', 'Mombasa', 'rating-token-15'),
('demo-user-4', 'Beauty', 'Event styling', 'Hair styling for corporate event', 5000.00, 'KES', 'completed', NOW() - INTERVAL '10 days', NOW() - INTERVAL '10 days' + INTERVAL '3 hours', 'Corporate Client', 'Mombasa', 'rating-token-16');

-- Insert demo ratings
INSERT INTO ratings (job_id, token, stars, review_text, rater_hash, is_used) 
SELECT j.id, j.rating_token, 
       CASE 
         WHEN random() < 0.7 THEN 5
         WHEN random() < 0.9 THEN 4
         ELSE 3
       END,
       CASE 
         WHEN random() < 0.6 THEN 'Excellent service, very professional and on time!'
         WHEN random() < 0.8 THEN 'Good work, would recommend.'
         ELSE 'Satisfactory service.'
       END,
       md5(j.client_name || j.id),
       true
FROM jobs j 
WHERE j.rating_token IS NOT NULL AND j.status = 'completed';

-- Insert demo badges
INSERT INTO badges (user_id, kind, status, approved_at) VALUES
('demo-user-1', 'phone_verified', 'approved', NOW() - INTERVAL '2 months'),
('demo-user-1', 'id_verified', 'pending', NULL),
('demo-user-2', 'phone_verified', 'approved', NOW() - INTERVAL '1 month'),
('demo-user-2', 'id_verified', 'approved', NOW() - INTERVAL '2 weeks'),
('demo-user-3', 'phone_verified', 'approved', NOW() - INTERVAL '3 months'),
('demo-user-3', 'trade_certified', 'approved', NOW() - INTERVAL '1 month'),
('demo-user-4', 'phone_verified', 'approved', NOW() - INTERVAL '2 months');

-- Insert legal directory entries
INSERT INTO legal_directory (name, specialty, region, phone, email, languages) VALUES
('Advocate Jane Muthoni', 'Employment Law', 'Nairobi', '+254701234567', 'jane@lawfirm.co.ke', ARRAY['English', 'Swahili']),
('Legal Aid Kenya', 'General Legal Aid', 'Nairobi', '+254702345678', 'help@legalaid.co.ke', ARRAY['English', 'Swahili']),
('Kisumu Legal Centre', 'Contract Disputes', 'Kisumu', '+254703456789', 'info@kisumulegal.co.ke', ARRAY['English', 'Swahili', 'Luo']),
('Mombasa Advocates', 'Personal Injury', 'Mombasa', '+254704567890', 'cases@mombasalaw.co.ke', ARRAY['English', 'Swahili']),
('Workers Rights Clinic', 'Labour Disputes', 'Nairobi', '+254705678901', 'clinic@workersrights.co.ke', ARRAY['English', 'Swahili']),
('Coast Legal Services', 'Small Claims', 'Mombasa', '+254706789012', 'services@coastlegal.co.ke', ARRAY['English', 'Swahili']);

-- Insert a demo legal case
INSERT INTO legal_cases (user_id, type, description, status, severity, ai_summary) VALUES
('demo-user-1', 'non_payment', 'Client refused to pay for completed transport service. Agreed amount was KES 1,500 for airport pickup but client only paid KES 500 claiming the ride was too expensive.', 'open', 'medium', 'Non-payment dispute for transport service. Client partially paid (KES 500 of KES 1,500). Recommended actions: 1) Document the original agreement, 2) Gather evidence of completed service, 3) Consider small claims court if amount justifies legal costs.');

-- Calculate and insert initial trust scores
INSERT INTO trust_scores (user_id, score, avg_rating, job_count, on_time_rate, approved_badges, client_response_rate)
SELECT 
    u.id,
    ROUND(
        40 * (COALESCE(avg_rating.avg_stars, 0) / 5.0) +
        25 * LEAST(COALESCE(job_stats.job_count, 0) / 20.0, 1.0) +
        15 * COALESCE(job_stats.on_time_rate, 0) +
        10 * COALESCE(badge_stats.approved_count, 0) / 3.0 +
        10 * 0.85  -- Mock client response rate
    )::INTEGER,
    COALESCE(avg_rating.avg_stars, 0),
    COALESCE(job_stats.job_count, 0),
    COALESCE(job_stats.on_time_rate, 0),
    COALESCE(badge_stats.approved_count, 0),
    85.0  -- Mock client response rate
FROM users u
LEFT JOIN (
    SELECT 
        j.user_id,
        AVG(r.stars) as avg_stars
    FROM jobs j
    JOIN ratings r ON j.id = r.job_id
    GROUP BY j.user_id
) avg_rating ON u.id = avg_rating.user_id
LEFT JOIN (
    SELECT 
        user_id,
        COUNT(*) as job_count,
        COUNT(CASE WHEN completed_at <= started_at + INTERVAL '1 day' THEN 1 END) * 100.0 / COUNT(*) as on_time_rate
    FROM jobs
    WHERE status = 'completed'
    GROUP BY user_id
) job_stats ON u.id = job_stats.user_id
LEFT JOIN (
    SELECT 
        user_id,
        COUNT(*) as approved_count
    FROM badges
    WHERE status = 'approved'
    GROUP BY user_id
) badge_stats ON u.id = badge_stats.user_id
WHERE u.is_demo = true;
