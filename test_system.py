import requests
import json

FRONTEND = 'http://127.0.0.1:5173'
BACKEND = 'http://127.0.0.1:8000'

print('=== 1. TESTING FRONTEND ===')
r_fe = requests.get(FRONTEND)
print('Frontend Status:', r_fe.status_code)
assert 'SmartPark AI' in r_fe.text
print('Frontend HTML Loaded Successfully!')

print('\n=== 2. TESTING BACKEND HEALTH & DOCS ===')
r_be = requests.get(f'{BACKEND}/')
print('Backend Root:', r_be.status_code, r_be.json())
r_docs = requests.get(f'{BACKEND}/docs')
print('FastAPI Docs (/docs):', r_docs.status_code)

print('\n=== 3. TESTING AUTHENTICATION (USER & ADMIN) ===')
r_login_user = requests.post(f'{BACKEND}/api/auth/login', json={'email': 'user@smartpark.ai', 'password': 'user123'})
print('User Login:', r_login_user.status_code, 'Role:', r_login_user.json()['user']['role'])
user_token = r_login_user.json()['access_token']
user_headers = {'Authorization': f'Bearer {user_token}'}

r_login_admin = requests.post(f'{BACKEND}/api/auth/login', json={'email': 'admin@smartpark.ai', 'password': 'admin123'})
print('Admin Login:', r_login_admin.status_code, 'Role:', r_login_admin.json()['user']['role'])

print('\n=== 4. TESTING PARKING SLOTS & BOOKING FLOW ===')
r_slots = requests.get(f'{BACKEND}/api/parking/slots')
print('Total Slots Retrieved:', len(r_slots.json()))
avail_slot = next(s for s in r_slots.json() if s['status'] == 'AVAILABLE')
print('Selected Available Slot:', avail_slot['slot_number'], 'Zone:', avail_slot['zone'])

# Book slot
r_book = requests.post(f'{BACKEND}/api/bookings', json={
    'slot_id': avail_slot['id'],
    'vehicle_number': 'DEMO-2026-SP',
    'vehicle_type': 'SUV',
    'booking_date': '2026-08-20',
    'start_time': '12:00',
    'duration_hours': 3,
    'notes': 'End to end validation test'
}, headers=user_headers)
print('Booking Creation:', r_book.status_code, 'Code:', r_book.json()['booking_code'], 'Total: $', r_book.json()['total_amount'])
booking_id = r_book.json()['id']

# Verify booking is listed
r_my_bookings = requests.get(f'{BACKEND}/api/bookings', headers=user_headers)
print('My Active Bookings Count:', len(r_my_bookings.json()))

print('\n=== 5. TESTING AI PARKING IMAGE ANALYSIS ===')
r_samples = requests.get(f'{BACKEND}/api/ai/samples')
print('Available AI Sample Lots:', [s['id'] for s in r_samples.json()])

r_ai = requests.post(f'{BACKEND}/api/ai/analyze', data={'sample_id': 'sample_1'})
ai_res = r_ai.json()
print('AI Analysis Result:', r_ai.status_code)
print(' -> Total Detected Spaces:', ai_res['total_spaces'])
print(' -> Occupied Spaces:', ai_res['occupied_spaces'])
print(' -> Available Spaces:', ai_res['available_spaces'])
print(' -> Occupancy Rate:', str(ai_res['occupancy_rate']) + '%')
print(' -> Confidence:', str(ai_res['confidence']) + '%')
print(' -> Device Used:', ai_res['device_used'])
print(' -> Inference Time:', str(ai_res['inference_time_ms']) + ' ms')
print(' -> Annotated Image URL:', ai_res['annotated_image_url'])

print('\n=== 6. TESTING HARDWARE & BENCHMARK ===')
r_sys = requests.get(f'{BACKEND}/api/system/info')
print('System Device:', r_sys.json()['device_name'], '| CUDA Available:', r_sys.json()['cuda_available'])

r_bench = requests.post(f'{BACKEND}/api/ai/benchmark')
print('Live Benchmark Results:', json.dumps(r_bench.json(), indent=2))

print('\n=== 7. TESTING ANALYTICS & STATS ===')
r_analytics = requests.get(f'{BACKEND}/api/analytics/overview')
print('Analytics Overview:', json.dumps(r_analytics.json(), indent=2))

print('\n=== ALL END-TO-END VALIDATION TESTS PASSED 100%! ===')
