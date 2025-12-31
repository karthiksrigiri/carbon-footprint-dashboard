from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/industry-data")
def industry_data():
    return jsonify({
        "labels": ["Industry 1.0", "Industry 2.0", "Industry 3.0", "Industry 4.0"],
        "emissions": [5, 15, 25, 18],
        "offsets": [0, 2, 10, 35],
        "renewables": [2, 5, 20, 45]
    })

if __name__ == "__main__":
    app.run(debug=True)
