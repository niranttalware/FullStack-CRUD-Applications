CREATE DATABASE IF NOT EXISTS cars_manag_system;
USE cars_manag_system;

CREATE TABLE IF NOT EXISTS cars (
  Car_Id INT AUTO_INCREMENT PRIMARY KEY,
  Comp_Name VARCHAR(100),
  Car_Name VARCHAR(100),
  Color VARCHAR(50),
  City VARCHAR(100),
  State VARCHAR(100),
  ZipCode VARCHAR(20),
  isAgree TINYINT(1),
  ImageUrl VARCHAR(500)
);
