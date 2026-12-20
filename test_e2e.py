import urllib.request
import urllib.error
import json
import sys
import time

API_BASE = 'http://127.0.0.1:8000'

def post_json(url, data, token=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    req = urllib.request.Request(
        url,
        data=json.dumps(data).encode('utf-8'),
        headers=headers
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.status, json.loads(resp.read().decode('utf-8'))

def put_json(url, data, token=None):
    headers = {'Content-Type': 'application/json'}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    req = urllib.request.Request(
        url,
        data=json.dumps(data).encode('utf-8'),
        headers=headers,
        method='PUT'
    )
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.status, json.loads(resp.read().decode('utf-8'))

def get_json(url, token=None):
    headers = {}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.status, json.loads(resp.read().decode('utf-8'))

def delete_req(url, token=None):
    headers = {}
    if token:
        headers['Authorization'] = f'Bearer {token}'
    req = urllib.request.Request(url, headers=headers, method='DELETE')
    with urllib.request.urlopen(req, timeout=25) as resp:
        return resp.status, json.loads(resp.read().decode('utf-8'))

print('=== 1. VERIFY HEALTH CHECK & ABROBUDDY BRANDING ===')
status, health = get_json(f'{API_BASE}/api/health')
assert status == 200
assert health.get('service') == 'AbroBuddy API', f"Expected 'AbroBuddy API', got {health.get('service')}"
print(f'[PASS] Health check verified: {health}')

print('\n=== 2. FETCH COUNTRIES & CATEGORIES ===')
status, countries_data = get_json(f'{API_BASE}/api/countries')
countries = countries_data['countries']
assert any(c['id'] == 'USA' for c in countries)
usa = [c for c in countries if c['id'] == 'USA'][0]
print(f'[PASS] USA Metadata: {usa["name"]}, Avg Tuition: ${usa.get("avg_tuition_usd")}')

status, cats_data = get_json(f'{API_BASE}/api/categories?country=USA')
cats = cats_data['categories']
assert any(c['id'] == 'computer_science' for c in cats)
print('[PASS] Category Computer Science verified.')

print('\n=== 3. FETCH UNIVERSITIES ===')
status, unis_data = get_json(f'{API_BASE}/api/universities?country=USA&category=computer_science')
unis = unis_data['universities']
assert len(unis) >= 5
target_uni = unis[0] # MIT Cambridge
print(f'[PASS] Found {len(unis)} universities. Selected: {target_uni["name"]} in {target_uni["city"]}')

print('\n=== 4. SIMULATE DEMO SCENARIO (2 YEARS) ===')
payload = {
    'country': 'USA',
    'category': 'computer_science',
    'university_id': target_uni['id'],
    'university_name': target_uni['name'],
    'city': target_uni['city'],
    'program': target_uni['program'],
    'level': target_uni['level'],
    'duration_years': 2.0,
    'annual_tuition': target_uni['annual_tuition_usd'],
    'monthly_rent': target_uni['monthly_rent_usd'],
    'savings': 45000,
    'family_contribution': 65000,
    'other_funding': 15000,
    'custom_flight': 1200,
    'custom_deposit': 1500,
    'academic_background': 'B.Tech in Computer Science',
    'academic_score': '8.6 CGPA',
    'climate_preference': 'Temperate / Four-Season',
    'transit_preference': 'Public Transit & Walkable Metro'
}
status, report = post_json(f'{API_BASE}/api/report/generate', payload)
assert status == 200
assert 'AbroBuddy Dossier' in report['meta']['title'], f"Expected AbroBuddy title, got {report['meta']['title']}"

sections = [
    'section_1_university_overview',
    'section_2_financial_report',
    'section_3_affordability',
    'section_4_financial_profile',
    'section_5_life_compatibility',
    'section_6_dynamic_country_risk',
    'section_7_india_relations',
    'section_8_dynamic_alerts'
]
for s in sections:
    assert s in report, f'Missing {s}'
    print(f'[PASS] {s}')

sec2 = report['section_2_financial_report']
sec3 = report['section_3_affordability']
annual_rec = sec2['annual_recurring_cost']
one_time = sec2['one_time_costs']
est_total = sec2['estimated_total_cost']
assert est_total == (annual_rec * 2.0) + one_time
print(f'[PASS] Mathematical validation: (Annual ${annual_rec} * 2) + OneTime ${one_time} == Total ${est_total}')

print('\n=== 5. TESTING DURATION SWITCH TO 1 YEAR ===')
payload['duration_years'] = 1.0
status, report_1yr = post_json(f'{API_BASE}/api/report/generate', payload)
sec2_1yr = report_1yr['section_2_financial_report']
assert sec2_1yr['estimated_total_cost'] == (annual_rec * 1.0) + one_time
print(f'[PASS] 1-Year Total Cost: ${sec2_1yr["estimated_total_cost"]} (Correctly scaled!)')

print('\n=== 6. TESTING USER REGISTRATION & AUTHENTICATION ===')
timestamp = int(time.time())
admin_email = f"admin@{timestamp}.abrobuddy.com"
student_email = f"student_{timestamp}@abrobuddy.com"

# Register Admin
status, admin_reg = post_json(f'{API_BASE}/api/auth/register', {
    'email': admin_email,
    'password': 'password123',
    'full_name': 'Admin User'
})
assert status == 200
admin_token = admin_reg['token']
admin_user = admin_reg['user']
assert admin_user['role'] == 'admin', f"Expected admin role, got {admin_user['role']}"
print(f'[PASS] Admin registered: {admin_email} with role={admin_user["role"]}')

# Register Regular Student User
status, student_reg = post_json(f'{API_BASE}/api/auth/register', {
    'email': student_email,
    'password': 'password123',
    'full_name': 'Student Jane Doe'
})
assert status == 200
student_token = student_reg['token']
student_user = student_reg['user']
assert student_user['role'] == 'user', f"Expected user role, got {student_user['role']}"
print(f'[PASS] Student registered: {student_email} with role={student_user["role"]}')

# Test Duplicate Registration rejection
try:
    post_json(f'{API_BASE}/api/auth/register', {
        'email': student_email,
        'password': 'password123',
        'full_name': 'Duplicate'
    })
    assert False, "Duplicate email should have raised error"
except urllib.error.HTTPError as e:
    assert e.code == 400
    print('[PASS] Duplicate registration rejected with HTTP 400.')

# Test Login
status, login_res = post_json(f'{API_BASE}/api/auth/login', {
    'email': student_email,
    'password': 'password123'
})
assert status == 200
assert login_res['token'] is not None
print('[PASS] Student login verified successfully.')

# Test Invalid Password Login rejection
try:
    post_json(f'{API_BASE}/api/auth/login', {
        'email': student_email,
        'password': 'wrongpassword'
    })
    assert False, "Invalid password should have raised error"
except urllib.error.HTTPError as e:
    assert e.code == 401
    print('[PASS] Invalid password rejected with HTTP 401.')

print('\n=== 7. TESTING USER PROFILE UPDATE ===')
status, prof_update = put_json(f'{API_BASE}/api/user/profile', {
    'full_name': 'Jane Doe, M.S. Candidate',
    'academic_background': 'B.Tech Information Technology',
    'academic_score': '9.1 CGPA',
    'primary_interest': 'Distributed Systems & Robotics',
    'climate_preference': 'Temperate / Four-Season',
    'transit_preference': 'Public Transit & Walkable Metro'
}, token=student_token)
assert status == 200
updated_user = prof_update['user']
assert updated_user['full_name'] == 'Jane Doe, M.S. Candidate'
assert updated_user['profile']['academic_score'] == '9.1 CGPA'
print(f'[PASS] Profile updated successfully: {updated_user["full_name"]} - {updated_user["profile"]["academic_score"]}')

print('\n=== 8. TESTING PERSISTENT REPORT HISTORY ===')
# Save Report
status, save_res = post_json(f'{API_BASE}/api/user/history', {
    'title': f'{target_uni["name"]} - Computer Science (2 Years)',
    'country': 'USA',
    'university_name': target_uni['name'],
    'program': target_uni['program'],
    'duration_years': 2.0,
    'annual_tuition': target_uni['annual_tuition_usd'],
    'estimated_total_cost': est_total,
    'affordability_status': sec3['status'],
    'funding_difference': sec3['funding_difference'],
    'report_payload': payload,
    'report_data': report
}, token=student_token)
assert status == 200
saved_id = save_res['report']['id']
print(f'[PASS] Dossier report saved to persistent history with ID #{saved_id}')

# List History
status, history_list = get_json(f'{API_BASE}/api/user/history', token=student_token)
assert status == 200
assert history_list['count'] >= 1
assert any(r['id'] == saved_id for r in history_list['reports'])
print(f'[PASS] History listing verified: found {history_list["count"]} saved dossier(s).')

# Fetch History Detail
status, history_detail = get_json(f'{API_BASE}/api/user/history/{saved_id}', token=student_token)
assert status == 200
assert history_detail['report']['report_data']['section_2_financial_report']['estimated_total_cost'] == est_total
print('[PASS] History detail retrieved with full 8-section report integrity.')

# Verify User Isolation: Admin cannot access student's history via student's ID directly
try:
    get_json(f'{API_BASE}/api/user/history/{saved_id}', token=admin_token)
    assert False, "Admin should not be able to read user's private history under their account"
except urllib.error.HTTPError as e:
    assert e.code == 404
    print('[PASS] User isolation confirmed: private saved records accessible only to owner.')

print('\n=== 9. TESTING FEEDBACK & COMMENTS ===')
# Submit Feedback
status, fb_res = post_json(f'{API_BASE}/api/feedback', {
    'rating': 5,
    'category': 'Financial Planning',
    'message': 'The dual-tier recurring vs one-time expense calculation is remarkably transparent and accurate!'
}, token=student_token)
assert status == 200
fb_id = fb_res['feedback']['id']
print(f'[PASS] Feedback submitted with ID #{fb_id} and rating=5')

# Public Reading of Feedback (no auth token required)
status, public_fb = get_json(f'{API_BASE}/api/feedback')
assert status == 200
assert any(f['id'] == fb_id for f in public_fb['feedback'])
print(f'[PASS] Public feedback reading verified: {public_fb["count"]} published review(s).')

# Add Comment to Feedback
status, comment_res = post_json(f'{API_BASE}/api/feedback/{fb_id}/comments', {
    'comment_text': 'I also verified the USGS and AQI live feeds and they matched the weather stations.'
}, token=student_token)
assert status == 200
print(f'[PASS] Comment added to feedback #{fb_id}: {comment_res["comment"]["comment_text"]}')

print('\n=== 10. TESTING ADMIN DASHBOARD & PERMISSIONS ===')
# Student attempt to access Admin Stats must be FORBIDDEN (403)
try:
    get_json(f'{API_BASE}/api/admin/stats', token=student_token)
    assert False, "Student should have been rejected with 403 Forbidden"
except urllib.error.HTTPError as e:
    assert e.code == 403
    print('[PASS] Non-admin access correctly denied with HTTP 403 Forbidden.')

# Admin access to Admin Stats
status, stats_res = get_json(f'{API_BASE}/api/admin/stats', token=admin_token)
assert status == 200
stats = stats_res['stats']
assert stats['total_users'] >= 2
assert stats['total_saved_reports'] >= 1
assert stats['total_feedbacks'] >= 1
print(f'[PASS] Admin stats retrieved from real database: {stats}')

# Admin User Management
status, users_res = get_json(f'{API_BASE}/api/admin/users', token=admin_token)
assert status == 200
assert len(users_res['users']) >= 2
for u in users_res['users']:
    assert 'hashed_password' not in u, "CRITICAL: Password hash must never be exposed"
    assert 'password' not in u, "CRITICAL: Password must never be exposed"
print(f'[PASS] Admin users list verified: {len(users_res["users"])} users safely projected without password exposure.')

# Admin Feedback Moderation
status, fb_mod = put_json(f'{API_BASE}/api/admin/feedback/{fb_id}/status', {
    'status': 'archived'
}, token=admin_token)
assert status == 200
assert fb_mod['feedback']['status'] == 'archived'
print(f'[PASS] Feedback #{fb_id} status successfully toggled to archived.')

print('\n=================================================================')
print('ALL INTEGRATION AND END-TO-END VERIFICATION CHECKS PASSED!')
print('=================================================================')
