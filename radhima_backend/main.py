"""Radhima 9.0 Python backend starter.

This is a small, rule-based tutor API. It is not a generative LLM.
Run locally with: uvicorn main:app --reload
"""
from __future__ import annotations

import re
from typing import Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Radhima 9.0 API", version="9.0.0")

# Restrict this list to the published student-hub origin in production.
# Localhost is included for development. Add the deployed API origin here
# only after choosing and configuring a hosting provider.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://vardhancse.github.io",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=700)

class ChatResponse(BaseModel):
    reply: str
    mode: str = "python-rule-based"

TOPICS = {
    "c": {
        "keywords": ("c programming", "what is c", "c language", "stdio", "printf", "scanf"),
        "title": "C programming",
        "reply": (
            "C is a general-purpose programming language used to learn programming "
            "fundamentals and build efficient software. A C program commonly has "
            "#include <stdio.h>, a main() function, statements and a return value. "
            "Start with printf(), variables, data types, if/else, loops, arrays and functions."
        ),
    },
    "python": {
        "keywords": ("python", "what is python", "python language", "python basics"),
        "title": "Python",
        "reply": (
            "Python is a readable, general-purpose programming language. You can use it "
            "for automation, data analysis, web backends and AI projects. Start with "
            "print(), variables, data types, if/else, loops, lists and functions."
        ),
    },
    "html": {
        "keywords": ("html", "web page structure"),
        "title": "HTML",
        "reply": (
            "HTML describes the structure and meaning of a web page. Headings, paragraphs, "
            "links, images, forms and buttons are represented with HTML elements."
        ),
    },
    "css": {
        "keywords": ("css", "styling", "style a website"),
        "title": "CSS",
        "reply": (
            "CSS controls how a web page looks: colours, spacing, typography, layout and "
            "responsive behaviour. HTML provides structure; CSS styles it."
        ),
    },
    "javascript": {
        "keywords": ("javascript", "js language"),
        "title": "JavaScript",
        "reply": (
            "JavaScript adds behaviour to web pages. It can respond to clicks, validate "
            "forms, update page content and communicate with a backend API."
        ),
    },
    "dsa": {
        "keywords": ("dsa", "data structures", "algorithms"),
        "title": "Data structures and algorithms",
        "reply": (
            "Data structures organise information; algorithms describe steps for solving "
            "problems. Begin with arrays, strings, linked lists, stacks, queues, searching "
            "and sorting. Practise one small problem at a time."
        ),
    },
    "networking": {
        "keywords": ("networking", "dns", "ip address", "router", "internet"),
        "title": "Computer networking",
        "reply": (
            "Computer networking connects devices so they can exchange data. Learn the "
            "roles of IP addresses, routers, DNS, HTTP/HTTPS and basic network layers."
        ),
    },
    "database": {
        "keywords": ("database", "sql", "select query"),
        "title": "Databases and SQL",
        "reply": (
            "A database stores organised information. SQL is used to work with relational "
            "databases. Start with tables, rows, columns, primary keys and SELECT queries."
        ),
    },
}

def normalise(value: str) -> str:
    return re.sub(r"\s+", " ", value.lower()).strip()

def make_reply(message: str) -> str:
    q = normalise(message)
    if not q:
        return "Type a question and I'll try to help."

    if re.search(r"\b(hi|hello|hey|hii|hai)\b", q):
        return (
            "Hello! I'm Radhima 9.0. I can help with beginner CSE topics, "
            "programming fundamentals and study questions. What would you like to learn?"
        )
    if any(x in q for x in ("who are you", "your name")):
        return (
            "I'm Radhima, the study assistant for the KITS CSE Student Hub. "
            "This first Python version uses a prepared knowledge library and simple "
            "matching; it is not yet a full generative AI model."
        )
    if any(x in q for x in ("what can you do", "capabilities", "help me")):
        return (
            "I can explain prepared beginner topics such as C, Python, HTML, CSS, "
            "JavaScript, DSA, networking and databases. Ask one specific question."
        )
    if any(x in q for x in ("thank you", "thanks", "thx")):
        return "You're welcome! Keep learning one concept at a time. 😊"
    if any(x in q for x in ("tell me a joke", "make me laugh", "joke")):
        return "Why did the programmer prefer dark mode? Because light attracts bugs. 😄"

    for topic in TOPICS.values():
        if any(keyword in q for keyword in topic["keywords"]):
            return (
                f"{topic['title']}\n\n{topic['reply']}\n\n"
                "Would you like a simple example, a step-by-step explanation or a practice question?"
            )

    if any(x in q for x in ("latest", "today", "current news", "weather")):
        return "I don't have live web access in this version, so I can't verify current information."

    return (
        "I don't have a reliable prepared answer for that question yet. "
        "Try asking about C, Python, HTML, CSS, JavaScript, DSA, networking or SQL."
    )

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "assistant": "Radhima", "version": "9.0.0"}

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    return ChatResponse(reply=make_reply(request.message))
