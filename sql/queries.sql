-- 1
SELECT ProductName, UnitPrice
FROM Products
WHERE Discontinued = 0
  AND UnitPrice > 20
ORDER BY UnitPrice DESC;

-- 2
SELECT p.ProductName, c.CategoryName
FROM Products AS p
JOIN Categories AS c ON c.CategoryID = p.CategoryID
WHERE c.CategoryName = 'Seafood';

-- 3
SELECT p.ProductName, c.CategoryName, s.CompanyName, s.Country
FROM Products AS p
JOIN Categories AS c ON c.CategoryID = p.CategoryID
JOIN Suppliers AS s ON s.SupplierID = p.SupplierID
WHERE p.Discontinued = 0
  AND p.UnitsInStock <= p.ReorderLevel;