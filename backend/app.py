from flask import Flask, jsonify, request
from flask_cors import CORS
import json
from db_config import get_db_connection, close_db_connection



app = Flask(__name__)

CORS(app)


@app.route("/api/recipes", methods = ['GET'] )
def get_recipes():
    page = request.args.get('page',1,type=int)
    limit = request.args.get('limit',10,type=int)

    offset = (page - 1) * limit

    connection = get_db_connection()
    if not connection:
        return jsonify({"error": "Database connection failed."}), 500
    
    cursor = connection.cursor(dictionary=True)

    try:
        cursor.execute("SELECT COUNT(*) as total FROM recipes")
        total_count = cursor.fetchone()['total']

        query = """
            SELECT id, cuisine, title, rating, prep_time, cook_time, 
                   total_time, description, nutrients, serves
            FROM recipes
            ORDER BY rating DESC, title ASC
            LIMIT %s OFFSET %s
        """
        cursor.execute(query, (limit, offset))
        recipes = cursor.fetchall()

        for recipe in recipes:
            if recipe['nutrients']:
                recipe['nutrients'] = json.loads(recipe['nutrients'])

        response = {
            "page": page,
            "limit": limit,
            "total": total_count,
            "data": recipes
        }

        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
    finally:
        cursor.close()
        close_db_connection(connection)

    
@app.route("/api/recipes/search", methods = ['GET'] )
def search_recipes():

    title = request.args.get('title',None)
    cuisine = request.args.get('cuisine',None)
    rating_filter = request.args.get('rating',None)
    total_time_filter = request.args.get('total_time',None)
    calories_filter = request.args.get('calories',None)

    connection = get_db_connection()
    if not connection:
        return jsonify({"error": "Database connection failed."}), 500
    
    cursor = connection.cursor(dictionary=True)

    try:

        query = """
            SELECT id, cuisine, title, rating, prep_time, cook_time, 
                   total_time, description, nutrients, serves
            FROM recipes
            WHERE 1=1
        """

        params = []

        if title:
            query += " AND title LIKE %s"
            params.append(f"%{title}%")  
        
        if cuisine:
            query += " AND cuisine = %s"
            params.append(cuisine)
        
        if rating_filter:
            operator, value = parse_comparison(rating_filter)
            if operator and value:
                query += f" AND rating {operator} %s"
                params.append(float(value))
        
        if total_time_filter:
            operator, value = parse_comparison(total_time_filter)
            if operator and value:
                query += f" AND total_time {operator} %s"
                params.append(int(value))
        
        if calories_filter:
            operator, value = parse_comparison(calories_filter)
            if operator and value:
                query += f" AND CAST(JSON_UNQUOTE(JSON_EXTRACT(nutrients, '$.calories')) AS UNSIGNED) {operator} %s"
                params.append(int(value))
        
        query += " ORDER BY rating DESC, title ASC"
        
        cursor.execute(query, params)
        recipes = cursor.fetchall()
       
        for recipe in recipes:
            if recipe['nutrients']:
                recipe['nutrients'] = json.loads(recipe['nutrients'])
        
        response = {
            "data": recipes
        }

        return jsonify(response), 200
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
    finally:
        cursor.close()
        close_db_connection(connection)

def parse_comparison(filter_string):

    if not filter_string:
        return None, None
    
    if filter_string.startswith('>='):
        return '>=', filter_string[2:].strip()
    elif filter_string.startswith('<='):
        return '<=', filter_string[2:].strip()
    elif filter_string.startswith('>'):
        return '>', filter_string[1:].strip()
    elif filter_string.startswith('<'):
        return '<', filter_string[1:].strip()
    elif filter_string.startswith('='):
        return '=', filter_string[1:].strip()
    else:
        return '=', filter_string.strip()

@app.route('/api/health', methods=['GET'])
def health_check():

    return jsonify({"status": "API is running"}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
