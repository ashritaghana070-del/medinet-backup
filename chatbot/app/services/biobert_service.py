from transformers import AutoTokenizer, AutoModelForTokenClassification, pipeline
import torch

# Load BioBERT NER model (pre-trained on PubMed)
MODEL_NAME = "dmis-lab/biobert-base-cased-v1.1"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForTokenClassification.from_pretrained(MODEL_NAME)

# Use a medical NER pipeline
ner_pipeline = pipeline(
    "ner",
    model=model,
    tokenizer=tokenizer,
    aggregation_strategy="simple"
)

def extract_medical_entities(text: str):
    try:
        results = ner_pipeline(text)
        entities = []
        for entity in results:
            if entity['entity_group'] in ['DISEASE', 'SYMPTOM', 'CHEMICAL']:
                entities.append(entity['word'])
        return list(set(entities))
    except:
        return []