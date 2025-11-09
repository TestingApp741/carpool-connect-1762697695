from flask import Flask, jsonify, send_from_directory
import os
from pathlib import Path

app = Flask(__name__)

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

@app.route('/')
def index():
    return send_from_directory(Path(__file__).resolve().parent, 'index.html')

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok"})

if __name__ == "__main__":
    import sys
    import random

    host = os.getenv('HOST', '0.0.0.0')
    port = os.getenv('PREVIEW_SERVER_PORT') or os.getenv('PORT') or random.randint(5000, 6000)

    app.run(host=host, port=int(port), debug=False)