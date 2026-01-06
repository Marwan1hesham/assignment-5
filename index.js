const express = require("express");
const mysql = require("mysql2");
const app = express();

const connection = mysql.createConnection({
  host: "localhost",
  database: "assignment",
  user: "root",
  password: "root",
});

//Q1
// connection.query("ALTER TABLE products add Category varchar(200)");

//Q2
// connection.query("ALTER TABLE products drop Category");

//Q3
// connection.query("alter table suppliers modify ContactNumber VARCHAR(15)");

//Q4
// connection.query("alter table products modify productName text(200) NOT NULL");

//Q5
// connection.query(
//   "INSERT INTO suppliers(SupplierName, ContactNumber) VALUES('FreshFoods', '01001234567')"
// );

//Q6
// connection.query(
//   "INSERT INTO products(productName, Price, StockQuantity, SupplierID ) VALUES('Milk', '15.00', '50', '1'), ('Bread', '10.00', '30', '1'), ('Eggs', '20.00', '40', '1')"
// );

//Q7
// connection.query(
//   "update products set Price = '25.00' where productName = 'Bread'"
// );

//Q8
// connection.query("delete from products where productName = 'Eggs'");

//Q9
// connection.query(
//   "SELECT p.ProductID, p.ProductName, SUM(s.QuantitySold) AS TotalQuantitySold FROM Products JOIN Sales ON products.ProductID = =sales.ProductID GROUP BY p.ProductID, p.ProductName;"
// );

//Q10
// connection.query("SELECT * FROM products ORDER BY StockQuantity DESC LIMIT 1;");

//Q11
// connection.query('SELECT * from suppliers WHERE SupplierName LIKE "F%";');

//Q12
// connection.query(
//   "SELECT * FROM `products` INNER JOIN sales where sales.QuantitySold = 0;"
// );

//Q13
// connection.query(
//   "SELECT productName, saleDate FROM `products` INNER JOIN sales;"
// );

//Q14
// connection.query(
//   "CREATE USER 'store_manager'@'lcalhost' IDENTIFIED BY '12345';"
// );
// connection.query(
//   "GRANT SELECT, INSERT, UPDATE ON assignment.* TO 'store_manager'@'localhost';"
// );

//Q15
// connection.query(
//   "REVOKE UPDATE ON assignment.* from 'store_manager'@'localhost';"
// );

//Q16
// connection.query(
//   "GRANT DELETE ON assignment.sales TO 'store_manager'@'localhost';"
// );
