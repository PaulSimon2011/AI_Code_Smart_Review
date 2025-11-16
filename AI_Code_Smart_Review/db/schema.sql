CREATE DATABASE IF NOT EXISTS smartreview_db;
USE smartreview_db;

CREATE TABLE IF NOT EXISTS code_reviews (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  filename VARCHAR(255),
  code LONGTEXT,
  review LONGTEXT,
  language VARCHAR(100),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);