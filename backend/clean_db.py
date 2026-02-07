from db_config import get_db_connection, close_db_connection

def remove_duplicates():
    print("Connecting to database...")
    connection = get_db_connection()
    if not connection:
        print("Failed to connect.")
        return

    try:
        cursor = connection.cursor(dictionary=True)
        
        # 1. Select all recipes
        print("Fetching recipes...")
        cursor.execute("SELECT id, title FROM recipes ORDER BY id ASC")
        recipes = cursor.fetchall()
        
        seen_titles = set()
        ids_to_delete = []
        
        # 2. Identify duplicates
        for recipe in recipes:
            # FIX: Handle None titles safely
            raw_title = recipe['title']
            if raw_title:
                title = raw_title.strip().lower()
            else:
                title = "" # Treat NULL titles as empty string
            
            # If we've seen this title before, mark ID for deletion
            if title in seen_titles:
                ids_to_delete.append(recipe['id'])
            else:
                seen_titles.add(title)
        
        print(f"Total recipes found: {len(recipes)}")
        print(f"Unique recipes: {len(seen_titles)}")
        print(f"Duplicates to delete: {len(ids_to_delete)}")
        
        if not ids_to_delete:
            print("No duplicates found! Your database is clean.")
            return

        # 3. Delete duplicates in batches
        batch_size = 1000
        for i in range(0, len(ids_to_delete), batch_size):
            batch = ids_to_delete[i:i + batch_size]
            placeholders = ', '.join(['%s'] * len(batch))
            sql = f"DELETE FROM recipes WHERE id IN ({placeholders})"
            cursor.execute(sql, batch)
            connection.commit()
            print(f"Deleted batch {i // batch_size + 1}...")

        print("✅ Cleanup complete! Duplicates removed.")

    except Exception as e:
        print(f"An error occurred: {e}")
    finally:
        if connection.is_connected():
            cursor.close()
            connection.close()
            print("Database connection closed.")

if __name__ == "__main__":
    remove_duplicates()