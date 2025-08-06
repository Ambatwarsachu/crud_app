from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId

app = Flask(__name__)
CORS(app)

client = MongoClient("mongodb://localhost:27017/")
db = client["user_db"]
collection = db["users"]

@app.route("/users", methods=["GET"])
def get_users():
    users = []
    for user in collection.find():
        user["_id"] = str(user["_id"])
        users.append(user)
    return jsonify(users)

@app.route("/users", methods=["POST"])
def add_user():
    data = request.json
    result = collection.insert_one(data)
    return jsonify({"_id": str(result.inserted_id)}), 201

@app.route("/users/<id>", methods=["PUT"])
def update_user(id):
    data = request.json
    # Remove _id if present to avoid MongoDB update error
    if '_id' in data:
        del data['_id']
    collection.update_one({"_id": ObjectId(id)}, {"$set": data})
    return jsonify({"msg": "Updated"})

@app.route("/users/<id>", methods=["DELETE"])
def delete_user(id):
    collection.delete_one({"_id": ObjectId(id)})
    return jsonify({"msg": "Deleted"})

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0")
