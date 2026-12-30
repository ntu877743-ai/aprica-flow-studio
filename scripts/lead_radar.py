#!/usr/bin/env python3
"""
Aprica Flow Studio — 24/7 Automated Lead & Job Radar (Zero Dependencies)
------------------------------------------------------------------------
Scans public RSS/Atom feeds every 2 hours via GitHub Actions for short-turnaround
opportunities matching Aprica Flow Studio:
  - UI/UX Landing Page & Redesign ($89)
  - Google Sheets / Apps Script Automation ($69)
  - Telegram Bot / Full Launchpad ($129)

Runs 100% free with ZERO AI tokens by default; optionally upgrades pitch text
when GEMINI_API_KEY (free tier from Google AI Studio) is provided.
"""

from __future__ import annotations

import argparse
import html
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path

STOREFRONT_URL = os.environ.get(
    "STOREFRONT_URL", "https://ntu877743-ai.github.io/aprica-flow-studio/"
)
USER_AGENT = "ApricaFlowStudio-LeadRadar/1.0 (+https://github.com/ntu877743-ai/aprica-flow-studio)"

FEEDS = [
    ("reddit/forhire", "https://www.reddit.com/r/forhire/new/.rss"),
    ("reddit/freelance_forhire", "https://www.reddit.com/r/freelance_forhire/new/.rss"),
    ("reddit/slavelabour", "https://www.reddit.com/r/slavelabour/new/.rss"),
    ("reddit/GoogleAppsScript", "https://www.reddit.com/r/GoogleAppsScript/new/.rss"),
    ("reddit/sheets", "https://www.reddit.com/r/sheets/new/.rss"),
    ("reddit/smallbusiness", "https://www.reddit.com/r/smallbusiness/new/.rss"),
    ("weworkremotely/frontend", "https://weworkremotely.com/categories/remote-front-end-programming-jobs.rss"),
]

SKILL_WEIGHTS = {
    "landing page": 30,
    "redesign": 25,
    "ui/ux": 25,
    "ui ux": 25,
    "google sheets": 30,
    "apps script": 35,
    "appscript": 35,
    "telegram bot": 35,
    "telegram": 18,
    "automation": 25,
    "automate": 22,
    "webhook": 22,
    "crm": 20,
    "website": 18,
    "web design": 22,
    "html": 12,
    "css": 12,
    "zapier": 20,
    "spreadsheet": 20,
    "dashboard": 18,
}

REJECT_PATTERNS = re.compile(r"\[\s*for\s*hire\s*\]|\[\s*offer\s*\]", re.IGNORECASE)
HIRING_PATTERNS = re.compile(
    r"\[\s*hiring\s*\]|\[\s*task\s*\]|\blooking\s+for\b|\bneed\s+(?:someone|a\s+dev|help\s+building|a\s+freelancer)\b|\bhiring\b|\bcontract\b",
    re.IGNORECASE,
)


def strip_html(text: str) -> str:
    cleaned = re.sub(r"<[^>]+>", " ", text or "")
    cleaned = html.unescape(cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def local_tag(tag: str) -> str:
    return tag.split("}", 1)[-1] if "}" in tag else tag


def parse_feed_xml(xml_text: str, source: str) -> list[dict]:
    items: list[dict] = []
    if not xml_text or not xml_text.strip():
        return items
    try:
        root = ET.fromstring(xml_text)
    except ET.ParseError:
        return items

    for elem in root.iter():
        tag = local_tag(elem.tag)
        if tag not in ("entry", "item"):
            continue
        title = ""
        link = ""
        summary = ""
        entry_id = ""
        published = ""

        for child in elem:
            ctag = local_tag(child.tag)
            if ctag == "title" and child.text:
                title = child.text.strip()
            elif ctag == "id" and child.text:
                entry_id = child.text.strip()
            elif ctag == "guid" and child.text:
                entry_id = child.text.strip()
            elif ctag == "link":
                href = child.attrib.get("href", "").strip()
                text = (child.text or "").strip()
                if href and not link:
                    link = href
                elif text and not link:
                    link = text
            elif ctag in ("content", "summary", "description") and child.text and not summary:
                summary = strip_html(child.text)
            elif ctag in ("updated", "published", "pubDate") and child.text and not published:
                published = child.text.strip()

        uid = entry_id or link or title
        if not uid or not title:
            continue
        items.append(
            {
                "id": uid,
                "source": source,
                "title": strip_html(title),
                "link": link,
                "summary": summary[:400],
                "published": published,
            }
        )
    return items


def detect_category(text: str) -> str:
    low = text.lower()
    if any(k in low for k in ("telegram", "webhook", "bot", "zapier", "automation", "automate")):
        return "automation"
    if any(k in low for k in ("google sheets", "apps script", "appscript", "spreadsheet", "crm")):
        return "sheets"
    return "uiux"


def score_post(title: str, summary: str, source: str) -> int:
    combined = f"{title} {summary}".strip()
    if REJECT_PATTERNS.search(title):
        return -1

    score = 0
    if HIRING_PATTERNS.search(combined):
        score += 30
    elif "freelance" in combined.lower() or "budget" in combined.lower():
        score += 18

    low = combined.lower()
    for kw, weight in SKILL_WEIGHTS.items():
        if kw in low:
            score += weight

    # Favor direct gig subreddits
    if source in ("reddit/forhire", "reddit/freelance_forhire", "reddit/slavelabour"):
        if re.search(r"\[\s*hiring\s*\]|\[\s*task\s*\]", title, re.IGNORECASE):
            score += 20

    # WeWorkRemotely: require freelance/contract signal to stay aligned with 24-48h gigs
    if source.startswith("weworkremotely") and not re.search(r"contract|freelance|part[- ]time", low):
        score = min(score, 25)

    return score


def build_deterministic_pitch(post: dict, storefront_url: str = STOREFRONT_URL) -> str:
    cat = detect_category(f"{post['title']} {post['summary']}")
    if cat == "automation":
        return (
            f"Hi! I saw your post about \"{post['title'][:70]}\". "
            "I build zero-cost automation systems (Telegram bots, webhooks, payment verification & Google Sheets CRM) "
            "that run 24/7 on free Google/GitHub infrastructure with no monthly fees. "
            f"Live demo & fixed packages ($69–$129, 24–48h delivery): {storefront_url} — happy to send a quick workflow outline first!"
        )
    if cat == "sheets":
        return (
            f"Hi! I specialize in custom Google Sheets dashboards, Apps Script workflows & automated CRM trackers "
            f"and can deliver \"{post['title'][:60]}\" cleanly within 24 hours. "
            "Everything runs inside your own Google Drive with zero recurring fees. "
            f"See my live Sheets + Bot system demo here: {storefront_url} — send me your sheet columns and I'll reply with a clear plan!"
        )
    return (
        f"Hi! I'd love to help with \"{post['title'][:70]}\". "
        "At Aprica Flow Studio I design & code modern responsive landing pages (Dark/Light Bento SaaS aesthetic) "
        "with fast static deployment and clean lead capture, delivered in 24–48 hours ($89 fixed). "
        f"Live portfolio & interactive demo: {storefront_url} — happy to share a quick layout concept first!"
    )


def maybe_gemini_pitch(post: dict, api_key: str, storefront_url: str = STOREFRONT_URL) -> str | None:
    if not api_key:
        return None
    prompt = (
        "Write a concise, genuine, human 3-4 sentence freelance pitch (English, no fluff, no emojis) "
        f"for this post. Include my live demo link: {storefront_url}.\n"
        f"Title: {post['title']}\nDetails: {post['summary']}"
    )
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
        f"?key={urllib.parse.quote(api_key)}"
    )
    payload = json.dumps({"contents": [{"role": "user", "parts": [{"text": prompt}]}]}).encode("utf-8")
    req = urllib.request.Request(url, data=payload, headers={"Content-Type": "application/json"}, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            if resp.status != 200:
                return None
            data = json.loads(resp.read().decode("utf-8"))
            text = data["candidates"][0]["content"]["parts"][0]["text"].strip()
            return text[:900] if text else None
    except Exception:
        return None


def fetch_url(url: str, timeout: int = 12) -> str | None:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/atom+xml,application/rss+xml,text/xml"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8", errors="replace")
    except Exception as exc:
        print(f"[warn] Failed to fetch {url}: {exc}", file=sys.stderr)
        return None


def send_telegram_alert(token: str, chat_id: str, html_text: str) -> bool:
    if not token or not chat_id:
        return False
    url = f"https://api.telegram.org/bot{token}/sendMessage"
    data = urllib.parse.urlencode(
        {"chat_id": chat_id, "text": html_text, "parse_mode": "HTML", "disable_web_page_preview": "true"}
    ).encode("utf-8")
    req = urllib.request.Request(url, data=data, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            return resp.status == 200
    except Exception as exc:
        print(f"[warn] Telegram send failed: {exc}", file=sys.stderr)
        return False


def load_seen(path: Path) -> set[str]:
    if not path.exists():
        return set()
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return set(data.get("seen_ids", []))
    except Exception:
        return set()


def save_seen(path: Path, seen: set[str], max_keep: int = 800) -> None:
    ordered = sorted(seen)[-max_keep:]
    payload = {
        "seen_ids": ordered,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }
    path.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")


def filter_and_rank(posts: list[dict], seen: set[str], min_score: int = 45) -> list[dict]:
    ranked: list[dict] = []
    seen_now: set[str] = set()
    for p in posts:
        uid = p["id"]
        if uid in seen or uid in seen_now:
            continue
        score = score_post(p["title"], p["summary"], p["source"])
        if score >= min_score:
            entry = dict(p)
            entry["score"] = score
            ranked.append(entry)
            seen_now.add(uid)
    ranked.sort(key=lambda x: x["score"], reverse=True)
    return ranked


def format_telegram_message(lead: dict, pitch: str) -> str:
    safe_title = html.escape(lead["title"])
    safe_src = html.escape(lead["source"])
    safe_link = html.escape(lead["link"])
    safe_pitch = html.escape(pitch)
    return (
        f"🔥 <b>Job Radar Match ({lead['score']}đ) — {safe_src}</b>\n"
        f"<b>{safe_title}</b>\n"
        f"🔗 {safe_link}\n\n"
        f"<b>Mẫu Pitch gửi nhanh (copy):</b>\n"
        f"<pre>{safe_pitch}</pre>"
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Aprica Flow Studio Lead Radar")
    parser.add_argument("--dry-run", action="store_true", help="Do not save seen IDs or send Telegram alerts")
    parser.add_argument("--min-score", type=int, default=45, help="Minimum score threshold")
    parser.add_argument("--max-alerts", type=int, default=5, help="Max alerts per run")
    parser.add_argument(
        "--state-file",
        default=str(Path(__file__).resolve().parent / "seen_leads.json"),
        help="Path to deduplication JSON state file",
    )
    args = parser.parse_args()

    state_path = Path(args.state_file)
    seen = load_seen(state_path)
    all_posts: list[dict] = []

    for source, url in FEEDS:
        xml_text = fetch_url(url)
        if not xml_text:
            continue
        parsed = parse_feed_xml(xml_text, source)
        print(f"[info] {source}: fetched {len(parsed)} entries")
        all_posts.extend(parsed)

    matches = filter_and_rank(all_posts, seen, min_score=args.min_score)[: args.max_alerts]
    print(f"[info] Total fetched={len(all_posts)}, new high-score matches={len(matches)}")

    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_ADMIN_CHAT_ID", "").strip()
    gemini_key = os.environ.get("GEMINI_API_KEY", "").strip()

    if not args.dry_run and (not token or not chat_id):
        print("[info] Telegram secrets not configured yet — skipping alert dispatch (exit 0).")
        return 0

    for lead in matches:
        pitch = maybe_gemini_pitch(lead, gemini_key) or build_deterministic_pitch(lead)
        if args.dry_run:
            print(f"\n--- [{lead['score']}] {lead['source']} | {lead['title']} ---\n{lead['link']}\nPitch: {pitch}")
        else:
            ok = send_telegram_alert(token, chat_id, format_telegram_message(lead, pitch))
            if ok:
                seen.add(lead["id"])
                print(f"[sent] {lead['title'][:70]}")

    if not args.dry_run and matches:
        save_seen(state_path, seen)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
