import json
import math
from db_config import get_db_connection, close_db_connection


def is_nan(value):
    if isinstance(value, str) and value.lower() == 'nan':
        return True
    if isinstance(value, float) and math.isnan(value):
        return True
    return False


def clean_value(value):
    if is_nan(value):
        return None
    return value


def load_recipes_from_json(json_file_path):

    print(f"Reading JSON file from: {json_file_path}")
    try:
        with open(json_file_path, 'r', encoding='utf-8') as file:
            data = json.load(file)

        if isinstance(data, dict):
            recipes = data.values()
        else:
            recipes = data

        print(f"Successfully loaded {len(recipes)} recipes from JSON")

    except Exception as e:
        print(f"Error reading JSON file: {e}")
        return

    connection = get_db_connection()
    if not connection:
        print("Failed to connect to database")
        return

    cursor = connection.cursor()

    insert_query = """
        INSERT INTO recipes
        (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
    """

    success_count = 0
    error_count = 0

    for recipe in recipes:
        try:
            if not isinstance(recipe, dict):
                continue

            cuisine = recipe.get('cuisine')
            title = recipe.get('title')
            rating = clean_value(recipe.get('rating'))
            prep_time = clean_value(recipe.get('prep_time'))
            cook_time = clean_value(recipe.get('cook_time'))
            total_time = clean_value(recipe.get('total_time'))
            description = recipe.get('description')

            nutrients = json.dumps(recipe.get('nutrients', {}))
            serves = recipe.get('serves')

            data_tuple = (
                cuisine,
                title,
                rating,
                prep_time,
                cook_time,
                total_time,
                description,
                nutrients,
                serves
            )

            cursor.execute(insert_query, data_tuple)
            success_count += 1

        except Exception as e:
            recipe_title = recipe.get('title', 'Unknown')
            print(f"Error inserting recipe '{recipe_title}': {e}")
            error_count += 1

    connection.commit()

    print("\n=== Data Loading Complete ===")
    print(f"Successfully inserted: {success_count} recipes")
    print(f"Failed insertions: {error_count} recipes")

    cursor.close()
    close_db_connection(connection)


if __name__ == "__main__":
    json_file = "../database/US_recipes_null.json"
    load_recipes_from_json(json_file)
