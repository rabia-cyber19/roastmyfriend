from flask import Flask, jsonify, render_template, request
import random

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate_roast():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name") or "Your Friend").strip()[:60]
    category = str(data.get("category") or "friendly").strip().lower()

    roasts = {
        "savage": [
            f"{name}, even Google can't find your common sense.",
            f"{name}, your confidence is impressive considering your performance.",
            f"{name}, you're proof that updates don't always improve things.",
        ],
        "friendly": [
            f"{name}, you're a walking comedy show without the subscription.",
            f"{name}, life is better with you, but definitely louder.",
            f"{name}, you're everyone's favourite headache.",
        ],
        "dark": [
            f"{name}, even your shadow needs some personal space.",
            f"{name}, your future called. It wants a refund.",
            f"{name}, your luck needs emergency medical attention.",
        ],
        "academic": [
            f"{name}, even your calculator has stopped believing in you.",
            f"{name}, your GPA is playing hide and seek.",
            f"{name}, you study like exams are optional DLC.",
        ],
    }

    roast = random.choice(roasts.get(category, roasts["friendly"]))
    return jsonify({"roast": roast})


if __name__ == "__main__":
    app.run(debug=False)
