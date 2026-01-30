CREATE database IF NOT EXISTS recipe_db;
USE recipe_db;

DROP TABLE IF EXISTS recipes;

CREATE TABLE recipes(
    id INT AUTO_INCREMENT PRIMARY KEY,
    cuisine VARCHAR(255),
    rating FLOAT,
    prep_time INT,
    cook_time INT,
    total_time INT,
    description TEXT,
    nutrients JSON,
    serves VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

CREATE INDEX idx_rating ON recipes(rating);
CREATE INDEX idx_cuisine ON recipes(cuisine);
CREATE INDEX idx_title ON recipes(title);
CREATE INDEX idx_total_time ON recipes(total_time);



