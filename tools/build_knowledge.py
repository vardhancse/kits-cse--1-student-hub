"""Build and validate Radhima's static knowledge pack for GitHub Pages.
Run: python tools/build_knowledge.py
The browser loads the generated JSON; GitHub Pages does not execute Python server code.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "radhima-topics.json"
OUTPUT = ROOT / "radhima-knowledge.json"

def main():
    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    topics = data.get("topics", [])
    if not topics:
        raise SystemExit("Knowledge pack is empty")
    seen = set()
    for topic in topics:
        if not topic.get("title") or not topic.get("answer") or not topic.get("keywords"):
            raise SystemExit(f"Invalid topic: {topic!r}")
        key = topic["title"].casefold()
        if key in seen:
            raise SystemExit(f"Duplicate topic: {topic['title']}")
        seen.add(key)
    OUTPUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\\n", encoding="utf-8")
    print(f"Validated {len(topics)} Radhima topics -> {OUTPUT.name}")

if __name__ == "__main__":
    main()
