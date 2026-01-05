from flask import Flask, request, jsonify, Response, make_response
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
import bcrypt
import re
from app import generate_frames

app = Flask(__name__)
CORS(app, supports_credentials=True)  # Enable CORS for the app

# cache control
def add_cache_control(response):
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

camera_active = False
camera_thread = None

# MongoDB setup
client = MongoClient('mongodb://localhost:27017/')
db = client['user_db']
users_collection = db['users']

def is_valid_email(email):
    regex = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(regex, email)

def is_valid_contact_number(contact_number):
    regex = r'^\d{10}$|^\d{5} \d{5}$'
    return re.match(regex, contact_number)

def is_valid_vehicle_number(vehicle_number):
    regex = r'^[A-Za-z0-9-]+$'  # Adjust regex based on the actual format
    return re.match(regex, vehicle_number)

# validate registration
def validate_registration(data):
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    contact_number = data.get('contactNumber')
    vehicle_number = data.get('vehicleNumber')

    if not username or not email or not password:
        return {'error': 'Missing required fields'}, 400

    if len(username) < 3:
        return {'error': 'Username must be at least 3 characters long'}, 400

    if not is_valid_email(email):
        return {'error': 'Invalid email address'}, 400
    
    if not is_valid_contact_number(contact_number):
        return {'error': 'Invalid contact number format'}, 400
    
    if not is_valid_vehicle_number(vehicle_number):
        return {'error': 'Invalid vehicle number format'}, 400

    if len(password) < 6:
        return {'error': 'Password must be at least 6 characters long'}, 400

    if users_collection.find_one({'username': username}):
        return {'error': 'Username already exists'}, 400

    if users_collection.find_one({'email': email}):
        return {'error': 'Email already registered'}, 400

    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
    user_data = {
        'username': username,
        'email': email,
        'password': hashed_password,
        'contactNumber': contact_number,
        'vehicleNumber': vehicle_number
    }

    try:
        result = users_collection.insert_one(user_data)
        print(f"Inserted user data with id: {result.inserted_id}")
        return {'message': 'User registered successfully'}
    except Exception as e:
        print(f"Database insertion error: {e}")
        return {'error': 'Database error. Please try again later'}

# validate login
def validate_login(data):
    username = data.get('username')
    password = data.get('password')

    print(f"Received login data: {data}")

    if not username or not password:
        print('Validation Error: Missing required fields')
        return {'error': 'Missing required fields'}

    user = users_collection.find_one({'username': username})
    if not user:
        return {'error': 'User Not registered'}

    if not bcrypt.checkpw(password.encode('utf-8'), user['password']):
        return {'error': 'Invalid password'}

    return {'message': 'Login successful'}

@app.after_request
def after_request(response):
    return add_cache_control(response)

# route for register
@app.route('/register', methods=['POST'])
def register():
    if request.is_json:
        data = request.get_json()
        result = validate_registration(data)
        if 'error' in result:
            return add_cache_control(jsonify(result)), 400
        else:
            return add_cache_control(jsonify(result)), 201
    else:
        return add_cache_control(jsonify({'error': 'Content-Type must be application/json'})), 415

# route for login
@app.route('/login', methods=['POST'])
def login():
    if request.is_json:
        data = request.get_json()
        result = validate_login(data)
        if 'error' in result:
            return add_cache_control(jsonify(result)), 401
        else:
            return add_cache_control(jsonify(result)), 200
    else:
        return add_cache_control(jsonify({'error': 'Content-Type must be application/json'})), 415

@app.route('/users', methods=['POST', 'GET'])
def data():
    if request.method == 'POST':
        body = request.json
        username = body['username']
        email = body['email']
        password = body['password']
        contactNumber = body['contactNumber']
        vehicleNumber = body['vehicleNumber']
        

        if users_collection.find_one({'email': email}):
            return add_cache_control(jsonify({'error': 'Email already registered'})), 400

        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        db['users'].insert_one({
            "username": username,
            "email": email,
            "password": hashed_password,
            "contactNumber": contactNumber,
            "vehicleNumber": vehicleNumber
        })

        return add_cache_control(jsonify({
            'status': 'User added to MongoDB',
            "username": username,
            "email": email,
            "contactNumber": contactNumber,
            "vehicleNumber": vehicleNumber
        }))

    if request.method == 'GET':
        allData = db['users'].find()
        dataJson = []
        for data in allData:
            data['_id'] = str(data['_id'])
            del data['password']
            dataJson.append(data)
        return add_cache_control(jsonify(dataJson))
    
# route to get user by username
@app.route('/users/<string:username>', methods=['GET'])
def get_user(username):
    user = users_collection.find_one({'username': username})
    if user:
        user['_id'] = str(user['_id'])
        del user['password']
        return add_cache_control(jsonify(user))
    else:
        return add_cache_control(jsonify({'error': 'User not found'})), 404

# route to get user by id
@app.route('/users/<string:id>', methods=['GET', 'PUT', 'DELETE'])
def user_detail(id):
    if request.method == 'GET':
        user = db['users'].find_one({"_id": ObjectId(id)})
        if user:
            user['_id'] = str(user['_id'])
            del user['password']
            return add_cache_control(jsonify(user))
        else:
            return add_cache_control(jsonify({'error': 'User not found'})), 404

    if request.method == 'PUT':
        body = request.json
        username = body.get('username')
        email = body.get('email')
        password = body.get('password')
        drowsyTime = body.get('drowsyTime')

        updated_data = {}
        if username:
            updated_data['username'] = username
        if email:
            updated_data['email'] = email
        if password:
            hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
            updated_data['password'] = hashed_password
        if drowsyTime is not None:
            updated_data['drowsyTime'] = drowsyTime

        result = db['users'].update_one({"_id": ObjectId(id)}, {"$set": updated_data})

        if result.modified_count > 0:
            return add_cache_control(jsonify({'status': 'User updated'}))
        else:
            return add_cache_control(jsonify({'error': 'User not found or no new data to update'})), 404

    if request.method == 'DELETE':
        result = db['users'].delete_one({"_id": ObjectId(id)})

        if result.deleted_count > 0:
            return add_cache_control(jsonify({'status': 'User deleted'}))
        else:
            return add_cache_control(jsonify({'error': 'User not found'})), 404

# route for logout
@app.route('/logout', methods=['POST'])
def logout():
    # This is a placeholder for logout functionality. Implement as needed.
    # For example, if using sessions or tokens, handle their invalidation here.
    return add_cache_control(jsonify({'message': 'Logged out successfully'})), 200

# route for camera feed
@app.route('/video_feed')
def video_feed():
    return Response(generate_frames(), mimetype='multipart/x-mixed-replace; boundary=frame')


@app.route('/stop_camera', methods=['POST'])
def stop_camera():
    global camera_active, camera_thread
    camera_active = False
    if camera_thread is not None:
        camera_thread.join()
    return jsonify({"message": "Camera stopped"}), 200

if __name__ == '__main__':
    app.run(debug=True)