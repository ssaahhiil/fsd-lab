-- init_database.sql

CREATE DATABASE IF NOT EXISTS MyProjectDB;

USE MyProjectDB;

CREATE TABLE IF NOT EXISTS Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
);

INSERT INTO Users (username, email) VALUES ('alice', 'alice@example.com');
INSERT INTO Users (username, email) VALUES ('bob', 'bob@example.com');
