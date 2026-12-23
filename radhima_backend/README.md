# Radhima 10.0 — Python-only intelligence engine

This folder contains Radhima's rule-based Python API.

## What's new in 10.0

- Intent handling for greetings, thanks, help requests and jokes.
- Expanded structured knowledge for C, Python, Java, HTML, CSS, JavaScript, SQL, DSA, networking, operating systems and AI basics.
- Beginner-friendly explanations with key points.
- Optional code/example responses for supported topics.
- Short follow-up context through the `previous_topic` request field.
- Honest fallback responses when a topic is not in the prepared knowledge base.
- No external AI API and no external model calls.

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

## API

- `GET /health` — health check and version.
- `POST /chat` — accepts `{"message":"Explain Python","previous_topic":null}` and returns a prepared answer, detected topic and engine mode.

## Important limitations

Radhima 10.0 is a deterministic Python rule-based assistant, not a generative AI model. It cannot answer every question, browse live websites, or learn new facts automatically. Its short context is supplied by the client in each request; no server-side chat history is stored.

GitHub Pages serves static files and cannot run this Python API. The backend must be deployed to a separate Python hosting service before the website can call it. Check the host's current free-tier limits and privacy terms before choosing it. Do not put passwords, API keys or private student information in this public repository.

## Before connecting the website

1. Choose a Python host and deploy this folder.
2. Configure CORS for the exact student-hub website origin.
3. Add rate limiting and avoid logging private chat contents.
4. Test `/health` and `/chat`.
5. Connect the website UI to the deployed API URL only after testing.
