import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
from dotenv import load_dotenv
import json

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure OpenAI
openai.api_key = os.getenv('OPENAI_API_KEY', '')

DOSHA_DESCRIPTIONS = {
    'vata': 'Air & Space - Cool, Dry, Light. Needs grounding, warm, and nurturing foods.',
    'pitta': 'Fire & Water - Hot, Sharp, Intense. Needs cooling and soothing foods.',
    'kapha': 'Water & Earth - Cool, Heavy, Stable. Needs stimulating and warming foods.',
}

DOSHA_FOODS = {
    'vata': {
        'beneficial': ['warm rice', 'ghee', 'sesame oil', 'ginger', 'cinnamon', 'dates', 'warm milk'],
        'avoid': ['raw vegetables', 'cold foods', 'dry foods', 'excessive caffeine']
    },
    'pitta': {
        'beneficial': ['cool cucumber', 'coconut milk', 'mint', 'cilantro', 'oats', 'sweet rice'],
        'avoid': ['spicy foods', 'hot spices', 'coffee', 'alcohol', 'red meat']
    },
    'kapha': {
        'beneficial': ['ginger', 'turmeric', 'black pepper', 'warming spices', 'light grains', 'bitter greens'],
        'avoid': ['heavy foods', 'sweet foods', 'dairy', 'cold foods', 'fatty foods']
    }
}

def generate_meal_recommendations(prakriti, health_condition, digestion):
    """Generate meal recommendations based on Ayurvedic principles"""
    
    if not prakriti:
        prakriti = 'vata'
    
    dosha_info = DOSHA_DESCRIPTIONS.get(prakriti.lower(), DOSHA_DESCRIPTIONS['vata'])
    foods_info = DOSHA_FOODS.get(prakriti.lower(), DOSHA_FOODS['vata'])
    
    # If no API key, use template-based recommendations
    if not openai.api_key:
        return generate_template_recommendations(prakriti, health_condition, digestion, foods_info)
    
    try:
        prompt = f"""
        You are an Ayurvedic nutrition expert. Generate a detailed meal recommendation for a patient with:
        - Prakriti (Body Type): {prakriti}
        - Health Condition: {health_condition}
        - Digestion Level: {digestion}
        
        Dosha Information: {dosha_info}
        
        Beneficial Foods: {', '.join(foods_info['beneficial'])}
        Foods to Avoid: {', '.join(foods_info['avoid'])}
        
        Provide recommendations in JSON format with the following structure:
        {{
            "meal_plan": [
                {{
                    "meal": "breakfast/lunch/dinner/snack",
                    "suggested_food": "food name",
                    "why": "brief explanation of why this is good for this dosha"
                }}
            ],
            "dietary_tips": ["tip1", "tip2", "tip3"],
            "dosha_balancing": "explanation of how the meal plan balances the dosha"
        }}
        """
        
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are an Ayurvedic nutrition expert."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=1000
        )
        
        try:
            recommendations = json.loads(response.choices[0].message.content)
            return recommendations
        except json.JSONDecodeError:
            return generate_template_recommendations(prakriti, health_condition, digestion, foods_info)
    
    except Exception as e:
        print(f"OpenAI API Error: {e}")
        return generate_template_recommendations(prakriti, health_condition, digestion, foods_info)

def generate_template_recommendations(prakriti, health_condition, digestion, foods_info):
    """Generate template-based recommendations when API is unavailable"""
    
    meals = {
        'breakfast': f"Warm meal with {foods_info['beneficial'][0]} and warm milk",
        'lunch': f"Nutritious meal with {foods_info['beneficial'][1]} and warming spices",
        'dinner': f"Light meal with {foods_info['beneficial'][2]} and digestive herbs",
        'snack': f"Healthy snack: {foods_info['beneficial'][3]}"
    }
    
    return {
        "meal_plan": [
            {
                "meal": meal_type,
                "suggested_food": meal_suggestion,
                "why": f"Balances {prakriti} dosha and supports {digestion} digestion"
            }
            for meal_type, meal_suggestion in meals.items()
        ],
        "dietary_tips": foods_info['avoid'],
        "dosha_balancing": f"This meal plan is specifically designed to pacify {prakriti} dosha and support {health_condition or 'overall wellness'}."
    }

@app.route('/api/recommendations', methods=['POST'])
def get_recommendations():
    """Get AI-based meal recommendations"""
    try:
        data = request.json
        prakriti = data.get('prakriti', 'vata')
        health_condition = data.get('health_condition', '')
        digestion = data.get('digestion', 'normal')
        
        recommendations = generate_meal_recommendations(prakriti, health_condition, digestion)
        
        return jsonify(recommendations), 200
    
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/meal-suggestions', methods=['POST'])
def get_meal_suggestions():
    """Get specific meal suggestions"""
    try:
        data = request.json
        prakriti = data.get('prakriti', 'vata')
        condition = data.get('condition', '')
        
        foods_info = DOSHA_FOODS.get(prakriti.lower(), DOSHA_FOODS['vata'])
        
        return jsonify({
            "beneficial_foods": foods_info['beneficial'],
            "avoid_foods": foods_info['avoid'],
            "general_tips": [
                f"Eat according to {prakriti} dosha principles",
                "Maintain regular meal times",
                "Eat mindfully and slowly",
                "Include digestive spices",
                "Drink warm water with meals"
            ]
        }), 200
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({"status": "AI Service is running"}), 200

if __name__ == '__main__':
    print("Starting Ayurvedic AI Service...")
    app.run(debug=False, host='0.0.0.0', port=5001)
