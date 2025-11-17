import re
from typing import List

def clean_text(text: str) -> str:
    return re.sub(r'\s+', ' ', text.strip())

def extract_medical_keywords(text: str, entities: List[str]) -> List[str]:
    keywords = []
    for entity in entities:
        if entity.lower() in text.lower():
            keywords.append(entity)
    return list(set(keywords))