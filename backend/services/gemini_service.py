import os
import json
import re
import asyncio
from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def _clean_json(text: str) -> str:
    """Strip markdown code fences and extract raw JSON."""
    text = text.strip()
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    return text.strip()


async def generate_content(niche: str, audience: str, platform: str) -> dict:
    """
    Generate captions, hashtags, titles, and a 7-day content calendar
    for the given niche, target audience, and platform.
    """

    platform_context = {
        "Instagram": "visual storytelling, short punchy captions (under 150 chars), Reels, Stories, carousel posts",
        "YouTube": "long-form video, engaging thumbnails, SEO-optimized titles, descriptions, community posts",
    }.get(platform, "social media content")

    prompt = f"""
You are a professional social media strategist and content creator. 
Generate a complete content package for a creator in the **{niche}** niche targeting **{audience}** on **{platform}** ({platform_context}).

Return ONLY a valid JSON object (no markdown, no code fences) with this exact structure:

{{
  "captions": [
    {{ "title": "Caption 1 Title", "text": "Full caption text here...", "tone": "inspirational|educational|entertaining|promotional" }},
    {{ "title": "Caption 2 Title", "text": "Full caption text here...", "tone": "tone here" }},
    {{ "title": "Caption 3 Title", "text": "Full caption text here...", "tone": "tone here" }},
    {{ "title": "Caption 4 Title", "text": "Full caption text here...", "tone": "tone here" }},
    {{ "title": "Caption 5 Title", "text": "Full caption text here...", "tone": "tone here" }}
  ],
  "hashtags": {{
    "high_reach": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"],
    "medium_reach": ["#hashtag6", "#hashtag7", "#hashtag8", "#hashtag9", "#hashtag10"],
    "niche_specific": ["#hashtag11", "#hashtag12", "#hashtag13", "#hashtag14", "#hashtag15"]
  }},
  "titles": [
    {{ "title": "Video/Post Title 1", "hook": "Opening hook sentence", "type": "how-to|listicle|story|educational|entertainment" }},
    {{ "title": "Video/Post Title 2", "hook": "Opening hook sentence", "type": "type here" }},
    {{ "title": "Video/Post Title 3", "hook": "Opening hook sentence", "type": "type here" }},
    {{ "title": "Video/Post Title 4", "hook": "Opening hook sentence", "type": "type here" }},
    {{ "title": "Video/Post Title 5", "hook": "Opening hook sentence", "type": "type here" }}
  ],
  "calendar": [
    {{ "day": "Monday", "date_label": "Day 1", "content_type": "Reel|Post|Story|Video|Short", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "9:00 AM" }},
    {{ "day": "Tuesday", "date_label": "Day 2", "content_type": "type", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "12:00 PM" }},
    {{ "day": "Wednesday", "date_label": "Day 3", "content_type": "type", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "6:00 PM" }},
    {{ "day": "Thursday", "date_label": "Day 4", "content_type": "type", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "9:00 AM" }},
    {{ "day": "Friday", "date_label": "Day 5", "content_type": "type", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "3:00 PM" }},
    {{ "day": "Saturday", "date_label": "Day 6", "content_type": "type", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "10:00 AM" }},
    {{ "day": "Sunday", "date_label": "Day 7", "content_type": "type", "topic": "Topic title", "caption_preview": "Short preview...", "hashtags": ["#tag1", "#tag2", "#tag3"], "best_time": "5:00 PM" }}
  ],
  "strategy_tip": "One actionable pro tip for this niche and platform combination."
}}

Make all content highly specific to the {niche} niche and {audience} audience. Be creative, engaging, and platform-native.
"""

    response = await asyncio.to_thread(
        client.models.generate_content,
        model="gemini-2.5-flash",
        contents=prompt
    )

    raw = _clean_json(response.text)

    try:
        return json.loads(raw)
    except json.JSONDecodeError as e:
        raise ValueError(f"Gemini returned invalid JSON: {e}\nRaw: {raw[:300]}")