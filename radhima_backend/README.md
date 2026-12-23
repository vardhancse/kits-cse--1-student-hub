# Radhima 9.0 — Python backend starter

This folder contains the first Python API for Radhima. The API provides:

- `GET /health` — health check
- `POST /chat` — accepts a message and returns a prepared beginner-friendly answer

## Run locally

Use Python 3.10 or newer:

```bash
cd radhima_backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Open `http://127.0.0.1:8000/docs` to try the API.

## Important current limitations

This is a rule-based Python tutor starter, not a full ChatGPT-like language model. It has no live web access, no persistent conversation memory, and no PDF upload endpoint yet. The existing website chatbot has not been switched to this API yet.

GitHub Pages serves static files and cannot run this Python API. Deploy this folder to a separate Python hosting service before connecting the website. Check the host's current free-tier limits and privacy terms before choosing it. Do not put API keys, passwords or private student information in this public repository.

## Before public deployment

1. Choose a Python host.
2. Configure the production CORS origin to the exact student-hub website origin.
3. Add rate limiting and request logging that avoids storing private chat contents.
4. Test the health endpoint and chat endpoint.
5. Only then configure the website connector with the deployed API URL.
