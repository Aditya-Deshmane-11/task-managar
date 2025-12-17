from flask import Flask, jsonify, request, send_from_directory
import os

app = Flask(
    __name__,
    static_folder="../frontend/build",
    static_url_path=""
)

tasks = []
task_id_counter = 1

@app.route("/")
def serve_react():
    return send_from_directory(app.static_folder, "index.html")

@app.route("/tasks", methods=["GET"])
def get_tasks():
    return jsonify(tasks)

@app.route("/tasks", methods=["POST"])
def add_task():
    global task_id_counter
    data = request.get_json()

    task = {
        "id": task_id_counter,
        "title": data["title"],
        "completed": False,
        "dueTime": data.get("dueTime")
    }

    task_id_counter += 1
    tasks.append(task)
    return jsonify(task), 201

@app.route("/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    data = request.get_json()
    for task in tasks:
        if task["id"] == task_id:
            task["completed"] = data.get("completed", task["completed"])
            task["completedAt"] = data.get("completedAt")
            return jsonify(task)
    return jsonify({"error": "Task not found"}), 404

@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    global tasks
    tasks = [task for task in tasks if task["id"] != task_id]
    return jsonify({"message": "Task deleted"}), 200

if __name__ == "__main__":
    app.run()
