import pandas as pd
import os
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer
from .utils.config import Config

# Load ICD-11 dataset once
ICD_DF = None
VECTORIZER = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
ICD_VECTORS = None

def load_icd_data():
    global ICD_DF, ICD_VECTORS
    path = Config.ICD_DATA_PATH
    if not os.path.exists(path):
        raise FileNotFoundError(f"ICD-11 dataset not found at {path}")
    
    ICD_DF = pd.read_csv(path)
    texts = ICD_DF['title'].fillna("") + " " + ICD_DF['description'].fillna("")
    ICD_VECTORS = VECTORIZER.fit_transform(texts)

load_icd_data()

def match_icd_codes(symptoms: list, top_k=3):
    if not symptoms:
        return []
    
    query = " ".join(symptoms)
    query_vec = VECTORIZER.transform([query])
    similarities = cosine_similarity(query_vec, ICD_VECTORS).flatten()
    
    top_indices = similarities.argsort()[-top_k:][::-1]
    results = []
    for idx in top_indices:
        row = ICD_DF.iloc[idx]
        results.append({
            "code": row['code'],
            "title": row['title'],
            "description": row.get('description', ''),
            "confidence": float(similarities[idx])
        })
    return results