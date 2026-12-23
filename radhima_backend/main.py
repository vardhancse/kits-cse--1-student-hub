"""Radhima 10.0 — Python-only rule-based intelligence engine.

This API uses deterministic intent detection, topic matching, and short-turn
context. It does not call an external AI model or store chat history.
Run with: uvicorn main:app --reload
"""
from __future__ import annotations

import re
from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Radhima 10.0 API", version="10.0.0")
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
    previous_topic: str | None = Field(default=None, max_length=40)

class ChatResponse(BaseModel):
    reply: str
    topic: str | None = None
    mode: Literal["python-rule-based"] = "python-rule-based"
    version: str = "10.0.0"

TOPICS = {
    "c": {
        "names": ("c programming", "c language", "programming in c", "stdio", "printf", "scanf"),
        "title": "C programming",
        "intro": "C is a general-purpose language often used to learn programming fundamentals and build efficient software.",
        "points": ["A C program commonly starts with #include <stdio.h>.", "Execution begins in main().", "printf() displays output; scanf() reads formatted input.", "Learn variables, data types, conditions, loops, arrays and functions in that order."],
        "example": '#include <stdio.h>\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}',
    },
    "python": {
        "names": ("python programming", "python language", "python basics", "python code", "python"),
        "title": "Python",
        "intro": "Python is a general-purpose language known for readable syntax and a large ecosystem.",
        "points": ["print() displays information.", "Variables store values; Python infers their types.", "if/elif/else makes decisions.", "for and while repeat instructions.", "Lists store ordered collections; functions package reusable logic."],
        "example": 'name = "Student"\nprint("Hello,", name)',
    },
    "java": {
        "names": ("java programming", "java language", "java basics", "java code", "java"),
        "title": "Java",
        "intro": "Java is an object-oriented, statically typed language commonly used for backend, enterprise and Android-related development.",
        "points": ["A class groups data and behaviour.", "main() is the usual application entry point.", "Types are declared, for example int age = 18;.", "Learn conditions, loops, arrays, methods, classes and objects."],
        "example": 'class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}',
    },
    "html": {
        "names": ("html", "web page structure", "html basics"),
        "title": "HTML",
        "intro": "HTML gives a web page its structure and meaning.",
        "points": ["Headings use h1 to h6.", "Paragraphs use p.", "Links use a with an href attribute.", "Forms collect information using input, label and button elements."],
        "example": '<h1>Hello!</h1>\n<p>Welcome to my page.</p>',
    },
    "css": {
        "names": ("css", "stylesheets", "website styling", "css basics"),
        "title": "CSS",
        "intro": "CSS controls presentation: colours, spacing, typography, layout and responsive behaviour.",
        "points": ["Selectors choose elements.", "Properties define visual rules.", "Flexbox and Grid arrange layouts.", "Media queries adapt pages to different screen sizes."],
        "example": 'h1 {\n  color: teal;\n  font-size: 2rem;\n}',
    },
    "javascript": {
        "names": ("javascript", "java script", "js programming"),
        "title": "JavaScript",
        "intro": "JavaScript adds behaviour and interaction to web pages.",
        "points": ["const and let declare variables.", "Functions group reusable instructions.", "Events respond to user actions.", "The DOM lets scripts update page elements."],
        "example": 'const button = document.querySelector("button");\nbutton.addEventListener("click", () => {\n  alert("Hello!");\n});',
    },
    "dsa": {
        "names": ("dsa", "data structures", "algorithms", "data structure and algorithms"),
        "title": "Data structures and algorithms",
        "intro": "Data structures organise information; algorithms describe steps for solving problems.",
        "points": ["Arrays and strings are good starting points.", "Stacks use last-in, first-out order.", "Queues use first-in, first-out order.", "Searching and sorting are core techniques.", "Big-O describes how resource use grows as input grows."],
        "example": "Linear search: check each array element until the target is found or the array ends. Its worst-case time complexity is O(n).",
    },
    "sql": {
        "names": ("sql", "database", "databases", "select query", "database management"),
        "title": "SQL and databases",
        "intro": "A relational database stores information in tables. SQL is used to query and manage that information.",
        "points": ["Rows represent records; columns represent attributes.", "A primary key identifies a row.", "SELECT reads data; INSERT adds rows; UPDATE changes rows; DELETE removes rows.", "WHERE filters rows; ORDER BY sorts results."],
        "example": "SELECT name, marks\nFROM students\nWHERE marks >= 70\nORDER BY marks DESC;",
    },
    "networking": {
        "names": ("networking", "computer network", "dns", "ip address", "router", "internet"),
        "title": "Computer networking",
        "intro": "A computer network connects devices so they can exchange data.",
        "points": ["An IP address identifies a device interface on a network.", "Routers forward traffic between networks.", "DNS translates domain names into IP addresses.", "HTTP and HTTPS are used to transfer web resources."],
        "example": "When you open a website, DNS helps find its server address, then your browser connects and requests the page.",
    },
    "os": {
        "names": ("operating system", "os", "linux", "windows operating system"),
        "title": "Operating systems",
        "intro": "An operating system manages computer hardware and provides services for applications.",
        "points": ["Process management handles running programs.", "Memory management allocates and tracks memory.", "File systems organise stored data.", "Device drivers help the OS communicate with hardware."],
        "example": "Examples include Windows, Linux, macOS and Android.",
    },
    "ai": {
        "names": ("artificial intelligence", "machine learning", "ai", "ml"),
        "title": "Artificial intelligence",
        "intro": "Artificial intelligence is a broad field focused on building systems that perform tasks associated with intelligent behaviour.",
        "points": ["Machine learning finds patterns from data.", "Supervised learning uses labelled examples.", "Unsupervised learning looks for structure without target labels.", "Generative AI creates new text, images, audio or other outputs."],
        "example": "A spam filter can learn patterns from labelled messages and classify new messages.",
    },
}

GREETINGS = {"hi", "hello", "hey", "hii", "hai", "good morning", "good afternoon", "good evening"}
THANKS = {"thanks", "thank you", "thx", "thank u"}

def normalise(text: str) -> str:
    text = text.lower().replace("’", "'")
    text = re.sub(r"[^a-z0-9+#.\s'-]", " ", text)
    return re.sub(r"\s+", " ", text).strip()

def topic_for(q: str) -> str | None:
    # Exact phrase/word-boundary scoring reduces accidental substring matches.
    best_key, best_score = None, 0
    for key, topic in TOPICS.items():
        score = 0
        for phrase in topic["names"]:
            if phrase in q:
                score = max(score, len(phrase.split()) * 3 + (2 if phrase == q else 0))
        if score > best_score:
            best_key, best_score = key, score
    return best_key

def topic_reply(key: str, detail: str = "") -> str:
    item = TOPICS[key]
    lines = [item["title"], "", item["intro"], "", "Key points:"]
    lines.extend(f"• {point}" for point in item["points"])
    if detail in {"example", "code", "program", "syntax"}:
        lines.extend(["", "Simple example:", item["example"]])
    else:
        lines.extend(["", "Ask me for a simple example or a short practice question."])
    return "\n".join(lines)

def make_reply(message: str, previous_topic: str | None = None) -> tuple[str, str | None]:
    q = normalise(message)
    if not q:
        return "Type a question and I'll try to help.", None

    if q in GREETINGS or re.match(r"^(hi|hello|hey|hii|hai)\b", q):
        return "Hello! I'm Radhima 10.0. 😊 I can teach beginner CSE topics, explain code and help you practise. What are you learning today?", None
    if q in THANKS or q.startswith("thank you"):
        return "You're welcome! Keep learning one small concept at a time. 😊", previous_topic
    if any(phrase in q for phrase in ("who are you", "your name", "what is radhima")):
        return "I'm Radhima, the KITS CSE Student Hub assistant. I use a Python-only rule-based knowledge engine. I don't use an external AI API, and I will say when I don't know something.", None
    if any(phrase in q for phrase in ("what can you do", "your features", "help menu", "capabilities")):
        return "I can explain C, Python, Java, HTML, CSS, JavaScript, SQL, DSA, networking, operating systems and AI basics. I can give short examples, definitions and beginner practice guidance.", None
    if any(phrase in q for phrase in ("tell me a joke", "make me laugh", "joke")):
        return "Why did the programmer prefer dark mode? Because light attracts bugs. 😄", previous_topic
    if any(phrase in q for phrase in ("how are you", "how r u")):
        return "I'm running smoothly and ready to help with your studies! What shall we explore?", previous_topic
    if any(phrase in q for phrase in ("latest", "today", "current news", "weather", "live price")):
        return "I don't have live internet access. I can't verify current information, but I can explain the underlying topic.", None

    key = topic_for(q)
    if key:
        wants_example = any(word in q for word in ("example", "code", "program", "syntax", "show me"))
        return topic_reply(key, "example" if wants_example else ""), key

    # Short follow-up prompts inherit only the immediately previous topic.
    if previous_topic in TOPICS and len(q.split()) <= 6:
        if any(word in q for word in ("example", "code", "program", "syntax", "show")):
            return topic_reply(previous_topic, "example"), previous_topic
        if any(word in q for word in ("explain", "more", "details", "continue", "simple")):
            return topic_reply(previous_topic), previous_topic

    if any(word in q for word in ("definition", "define", "meaning", "what is")):
        return "I don't have a prepared definition for that term yet. Try asking about a supported CSE topic such as Python, DSA, SQL or networking.", None
    return "I don't have a reliable prepared answer for that yet. I won't guess. Try asking a specific question about C, Python, Java, HTML, CSS, SQL, DSA, networking, operating systems or AI.", None

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "assistant": "Radhima", "version": "10.0.0", "engine": "python-rules"}

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest) -> ChatResponse:
    reply, topic = make_reply(request.message, request.previous_topic)
    return ChatResponse(reply=reply, topic=topic)
