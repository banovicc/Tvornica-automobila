from flask import Flask, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

MODELGROUPS_URL = "https://konfigurator.audi.hr/cc-hr/be/hr_HR_AUDI23/api/v2/modelgroup?brand=A"

@app.route('/api/models', methods=['GET'])
def get_models():
    try:
        response = requests.get(MODELGROUPS_URL)
        response.raise_for_status()
        data = response.json()

      
        models = []
        for model_class in data['modelClasses']:
            model_entry = {
                "name": model_class["name"],
                "image": model_class["imageUrl"],
                "background": model_class["backgroundImageUrl"],
                "modelnum": len(model_class["modelGroupCodes"]),
                "podmodeli": []
            }
            
            for model_code in model_class["modelGroupCodes"]:
                model_group = next((mg for mg in data['modelgroups'] if mg["code"] == model_code), None)
                if model_group:
                    variants = model_group.get("variants", [])
                    price = "N/A"
                    if variants and len(variants) > 0:
                        price = variants[0].get("priceMin", {}).get("gross", "N/A")
                    
                    podmodel_entry = {
                        "code": model_code,
                        "name": model_group["name"],
                        "image": model_group["pictureURL"],
                        "price": price
                    }
                    model_entry["podmodeli"].append(podmodel_entry)
                else:
                    print(f"Model group nije pronađen za kod: {model_code}")
            
            models.append(model_entry)
        
        return jsonify({
            "models": models
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    

@app.route('/api/model/<code>', methods=['GET'])
def get_model_by_code(code):
    try:
        response = requests.get(MODELGROUPS_URL)
        response.raise_for_status()
        data = response.json()

        for model_group in data['modelgroups']:
            if model_group["code"] == code:
                variants = model_group.get("variants", [])
                first_variant = variants[0] if variants else {}
                price = first_variant.get("priceMin", {}).get("gross", "N/A")
                priceFormatted = f"{price:,.2f} €" if isinstance(price, (int, float)) else "N/A"

                return jsonify({
                    "code": model_group.get("code"),
                    "name": model_group.get("name"),
                    "year": model_group.get("year", "N/A"),
                    "brand": model_group.get("brand", "N/A"),
                    "image": model_group.get("pictureURL"),
                    "description": model_group.get("description") or "N/A",
                    "tagLine": model_group.get("tagLine") or "N/A",
                    "fuelTypes": model_group.get("fuelTypes", []),
                    "gearTypes": model_group.get("gearTypes", []),
                    "wheelDriveTypes": model_group.get("wheelDriveTypes", []),
                    "price": price,
                    "priceFormatted": priceFormatted,
                    "variants": [
                        {
                            "code": v.get("code", "N/A"),
                            "name": v.get("name", "N/A"),
                            "priceMin": v.get("priceMin", {}).get("gross", "N/A"),
                            "priceMax": v.get("priceMax", {}).get("gross", "N/A"),
                            "doorNumbers": v.get("doorNumbers", []),
                        }
                        for v in variants
                    ]
                })
        return jsonify({"error": "Model not found"}), 404

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)