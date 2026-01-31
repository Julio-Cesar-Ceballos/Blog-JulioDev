import json
import os

def generate_analysis():
    # 1. Simulamos datos crudos (podrían venir de un CSV o una DB)
    raw_data = [
        {"day": "Lunes", "users": 120, "revenue": 450},
        {"day": "Martes", "users": 150, "revenue": 520},
        {"day": "Miércoles", "users": 180, "revenue": 610},
        {"day": "Jueves", "users": 210, "revenue": 750},
        {"day": "Viernes", "users": 400, "revenue": 1200},
    ]

    # 2. Lógica de Data Science (Ejemplo: Calcular el ticket promedio)
    processed_data = []
    for entry in raw_data:
        avg_ticket = round(entry["revenue"] / entry["users"], 2)
        processed_data.append({
            **entry,
            "avg_ticket": avg_ticket
        })

    # 3. Definir la ruta de salida (Carpeta public del proyecto)
    # Buscamos la raíz del proyecto para no perdernos
    base_path = os.getcwd()
    output_dir = os.path.join(base_path, 'public', 'data')
    
    # Crear la carpeta si no existe
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    output_path = os.path.join(output_dir, 'analysis.json')

    # 4. Guardar como JSON
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(processed_data, f, indent=4, ensure_ascii=False)
    
    print(f"✅ ¡Éxito! Datos procesados y guardados en: {output_path}")

if __name__ == "__main__":
    generate_analysis()