-- Create database
CREATE DATABASE IF NOT EXISTS ayurveda_wellness;
USE ayurveda_wellness;

-- Practitioners table
CREATE TABLE IF NOT EXISTS practitioners (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Patients table
CREATE TABLE IF NOT EXISTS patients (
  id INT PRIMARY KEY AUTO_INCREMENT,
  practitioner_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  age INT,
  gender ENUM('male', 'female', 'other'),
  prakriti ENUM('vata', 'pitta', 'kapha') NOT NULL,
  health_condition VARCHAR(255),
  lifestyle ENUM('sedentary', 'moderate', 'active'),
  digestion ENUM('weak', 'normal', 'strong'),
  bowel_pattern ENUM('constipated', 'regular', 'loose'),
  water_intake ENUM('low', 'normal', 'high'),
  meal_preferences TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (practitioner_id) REFERENCES practitioners(id) ON DELETE CASCADE
);

-- Foods table
CREATE TABLE IF NOT EXISTS foods (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  calories INT,
  protein DECIMAL(5, 2),
  fat DECIMAL(5, 2),
  carbs DECIMAL(5, 2),
  fiber DECIMAL(5, 2),
  rasa VARCHAR(255),
  guna JSON,
  virya VARCHAR(100),
  vipaka VARCHAR(100),
  dosha_impact JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Diet charts table
CREATE TABLE IF NOT EXISTS diet_charts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  patient_id INT NOT NULL,
  meal_plan JSON,
  nutrition_summary JSON,
  dosha_balance JSON,
  recommendations JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE
);

-- Insert sample foods
INSERT INTO foods (name, category, calories, protein, fat, carbs, fiber, rasa, guna, dosha_impact) VALUES
('Rice', 'Grain', 130, 3, 0.5, 28, 0.5, 'sweet', '{"temperature": "warm", "weight": "heavy"}', '{"vata": -1, "pitta": 0, "kapha": 1}'),
('Turmeric', 'Spice', 354, 9.7, 6.3, 65, 21, 'bitter,pungent', '{"temperature": "hot", "weight": "light"}', '{"vata": 1, "pitta": -1, "kapha": -1}'),
('Ghee', 'Fat', 900, 0, 100, 0, 0, 'sweet', '{"temperature": "warm", "weight": "heavy", "texture": "oily"}', '{"vata": -1, "pitta": -1, "kapha": 1}'),
('Green Beans', 'Vegetable', 31, 2, 0.1, 7, 2.7, 'bitter,astringent', '{"temperature": "cool", "weight": "light"}', '{"vata": 1, "pitta": -1, "kapha": -1}'),
('Coconut Milk', 'Dairy', 568, 5.2, 57, 6.1, 0, 'sweet', '{"temperature": "cool", "weight": "heavy", "texture": "oily"}', '{"vata": -1, "pitta": -1, "kapha": 1}');

-- Insert demo practitioner (email: admin@ayurveda.com, password: password123 hashed)
INSERT INTO practitioners (email, password, name) VALUES
('admin@ayurveda.com', '$2a$10$7V3CXxWb5ZKrXn5zk5X2Ie8.dWrJJM.K8X6YzXk5M5PvH0YPkM5Sa', 'Dr. Rajesh Kumar');

-- Insert demo patient
INSERT INTO patients (practitioner_id, name, email, age, gender, prakriti, health_condition, lifestyle, digestion, bowel_pattern, water_intake, meal_preferences) VALUES
(1, 'Amit Sharma', 'amit@example.com', 35, 'male', 'vata', 'Digestion issues', 'moderate', 'weak', 'regular', 'normal', 'Vegetarian');
