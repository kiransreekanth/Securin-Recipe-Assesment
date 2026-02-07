from flask import Flask, jsonify, request
from flask_cors import CORS
import json
from db_config import get_db_connection, close_db_connection

app = Flask(__name__)
CORS(app)

def build_filter_query(filters):
    conditions = []
    params = []

    if filters.get('title'):
        conditions.append("title LIKE %s")
        params.append(f"%{filters['title']}%")
    
    if filters.get('cuisine'):
        conditions.append("cuisine LIKE %s")
        params.append(f"%{filters['cuisine']}%")

    # Handle numeric comparisons
    for field, db_col in [('rating', 'rating'), ('total_time', 'total_time')]:
        if filters.get(field):
            operator, value = parse_comparison(filters[field])
            if operator and value:
                conditions.append(f"{db_col} {operator} %s")
                params.append(float(value))

    if filters.get('calories'):
        operator, value = parse_comparison(filters['calories'])
        if operator and value:
            conditions.append(f"CAST(JSON_UNQUOTE(JSON_EXTRACT(nutrients, '$.calories')) AS UNSIGNED) {operator} %s")
            params.append(int(value))

    where_clause = " WHERE " + " AND ".join(conditions) if conditions else ""
    return where_clause, params

def parse_comparison(filter_string):
    if not filter_string: return None, None
    filter_string = str(filter_string).strip()
    if filter_string.startswith('>='): return '>=', filter_string[2:].strip()
    if filter_string.startswith('<='): return '<=', filter_string[2:].strip()
    if filter_string.startswith('>'): return '>', filter_string[1:].strip()
    if filter_string.startswith('<'): return '<', filter_string[1:].strip()
    return '=', filter_string.strip()

@app.route("/api/recipes", methods=['GET'])
def get_recipes():
    page = request.args.get('page', 1, type=int)
    limit = request.args.get('limit', 10, type=int)
    
    filters = {
        'title': request.args.get('title'),
        'cuisine': request.args.get('cuisine'),
        'rating': request.args.get('rating'),
        'total_time': request.args.get('total_time'),
        'calories': request.args.get('calories')
    }

    offset = (page - 1) * limit
    connection = get_db_connection()
    if not connection:
        return jsonify({"error": "Database connection failed."}), 500
    
    cursor = connection.cursor(dictionary=True)

    try:
        where_clause, params = build_filter_query(filters)

        # 1. Total Count
        count_query = f"SELECT COUNT(DISTINCT id) as total FROM recipes {where_clause}"
        cursor.execute(count_query, params)
        total_count = cursor.fetchone()['total']

        # 2. Recipes Data (ADDED DISTINCT TO PREVENT DUPLICATES)
        data_query = f"""
            SELECT DISTINCT id, cuisine, title, rating, prep_time, cook_time, 
                   total_time, description, nutrients, serves
            FROM recipes
            {where_clause}
            ORDER BY rating DESC, title ASC
            LIMIT %s OFFSET %s
        """
        cursor.execute(data_query, params + [limit, offset])
        recipes = cursor.fetchall()
        
        # Parse nutrients
        for recipe in recipes:
            if recipe['nutrients'] and isinstance(recipe['nutrients'], str):
                try:
                    recipe['nutrients'] = json.loads(recipe['nutrients'])
                except:
                    pass

        # 3. Statistics
        rating_query = f"""
            SELECT FLOOR(rating) as star, COUNT(*) as count 
            FROM recipes {where_clause} 
            GROUP BY FLOOR(rating) 
            ORDER BY star DESC
        """
        cursor.execute(rating_query, params)
        rating_stats = cursor.fetchall()

        cuisine_query = f"""
            SELECT cuisine, COUNT(*) as count 
            FROM recipes {where_clause} 
            GROUP BY cuisine 
            ORDER BY count DESC 
            LIMIT 5
        """
        cursor.execute(cuisine_query, params)
        cuisine_stats = cursor.fetchall()

        response = {
            "data": recipes,
            "total": total_count,
            "stats": {
                "ratings": rating_stats,
                "cuisines": cuisine_stats,
                "total_matches": total_count
            }
        }

        return jsonify(response), 200
    
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500
    
    finally:
        cursor.close()
        close_db_connection(connection)

if __name__ == "__main__":
    app.run(debug=True)