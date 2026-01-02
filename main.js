// Part 3: (Using Node.js and MySQL) Answer the Questions below based on the given Scenario
// const express = require("express");
// const mysql = require("mysql2");

// const app = express();
// app.use(express.json());

// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "", 
//   database: "retail_store"
// });

// db.connect(err => {
//   if (err) {
//     console.log("DB Error:", err);
//     return;
//   }
//   console.log("Connected to MySQL");
// });


// app.post("/add-supplier", (req, res) => {
//   const { SupplierName, ContactNumber } = req.body;

//   const sql = `
//     INSERT INTO Suppliers (SupplierName, ContactNumber)
//     VALUES (?, ?)
//   `;

//   db.query(sql, [SupplierName, ContactNumber], (err) => {
//     if (err) return res.status(500).send(err);
//     res.send("Supplier added successfully");
//   });
// });

// app.post("/add-product", (req, res) => {
//   const { ProductName, Price, StockQuantity, SupplierID } = req.body;

//   const sql = `
//     INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
//     VALUES (?, ?, ?, ?)
//   `;

//   db.query(sql, [ProductName, Price, StockQuantity, SupplierID], (err) => {
//     if (err) return res.status(500).send(err);
//     res.send("Product added successfully");
//   });
// });

// app.get("/products", (req, res) => {
//   db.query("SELECT * FROM Products", (err, result) => {
//     if (err) return res.status(500).send(err);
//     res.json(result);
//   });
// });

// app.post("/add-sale", (req, res) => {
//   const { ProductID, QuantitySold, SaleDate } = req.body;

//   const sql = `
//     INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
//     VALUES (?, ?, ?)
//   `;

//   db.query(sql, [ProductID, QuantitySold, SaleDate], (err) => {
//     if (err) return res.status(500).send(err);
//     res.send("Sale recorded successfully");
//   });
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });






// (Using Node.js and MySQL) generate queries that perform the following tasks (8 Grades):


const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "store_db"
});

app.post("/create-tables", (req, res) => {
  const suppliers = `
    CREATE TABLE IF NOT EXISTS Suppliers (
      SupplierID INT AUTO_INCREMENT PRIMARY KEY,
      SupplierName VARCHAR(100),
      ContactNumber VARCHAR(10)
    )
  `;

  const products = `
    CREATE TABLE IF NOT EXISTS Products (
      ProductID INT AUTO_INCREMENT PRIMARY KEY,
      ProductName VARCHAR(100),
      Price DECIMAL(10,2),
      StockQuantity INT,
      SupplierID INT,
      FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID)
    )
  `;

  const sales = `
    CREATE TABLE IF NOT EXISTS Sales (
      SaleID INT AUTO_INCREMENT PRIMARY KEY,
      ProductID INT,
      Quantity INT,
      SaleDate DATE,
      FOREIGN KEY (ProductID) REFERENCES Products(ProductID)
    )
  `;

  db.execute(suppliers, (err) => {
    if (err) return res.status(500).json({ error: err.message });

    db.execute(products, (err) => {
      if (err) return res.status(500).json({ error: err.message });

      db.execute(sales, (err) => {
        if (err) return res.status(500).json({ error: err.message });

        res.json({ message: "Tables created successfully" });
      });
    });
  });
});

app.put("/add-category", (req, res) => {
  const sql = `ALTER TABLE Products ADD Category VARCHAR(50)`;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Category added" });
  });
});

app.put("/remove-category", (req, res) => {
  const sql = `ALTER TABLE Products DROP COLUMN Category`;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Category removed" });
  });
});

app.put("/update-contact", (req, res) => {
  const sql = `
    ALTER TABLE Suppliers
    MODIFY ContactNumber VARCHAR(15)
  `;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "ContactNumber updated" });
  });
});

app.put("/not-null-productname", (req, res) => {
  const sql = `
    ALTER TABLE Products
    MODIFY ProductName VARCHAR(100) NOT NULL
  `;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "ProductName set to NOT NULL" });
  });
});

app.post("/insert-data", (req, res) => {
  const supplier = `
    INSERT INTO Suppliers (SupplierName, ContactNumber)
    VALUES ('FreshFoods', '01001234567')
  `;

  db.execute(supplier, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    const supplierId = result.insertId;

    const products = `
      INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
      VALUES
      ('Milk', 15, 50, ${supplierId}),
      ('Bread', 10, 30, ${supplierId}),
      ('Eggs', 20, 40, ${supplierId})
    `;

    db.execute(products, (err) => {
      if (err) return res.status(500).json({ error: err.message });

      const sale = `
        INSERT INTO Sales (ProductID, Quantity, SaleDate)
        VALUES (
          (SELECT ProductID FROM Products WHERE ProductName='Milk'),
          2,
          '2025-05-20'
        )
      `;

      db.execute(sale, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Data inserted successfully" });
      });
    });
  });
});

app.put("/update-bread", (req, res) => {
  const sql = `
    UPDATE Products
    SET Price = 25
    WHERE ProductName = 'Bread'
  `;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Bread price updated" });
  });
});

app.delete("/delete-eggs", (req, res) => {
  const sql = `DELETE FROM Products WHERE ProductName = 'Eggs'`;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Eggs deleted" });
  });
});

app.get("/total-sold", (req, res) => {
  const sql = `
    SELECT P.ProductName, SUM(S.Quantity) AS TotalSold
    FROM Products P
    LEFT JOIN Sales S ON P.ProductID = S.ProductID
    GROUP BY P.ProductName
  `;

  db.execute(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.get("/highest-stock", (req, res) => {
  const sql = `
    SELECT * FROM Products
    ORDER BY StockQuantity DESC
    LIMIT 1
  `;

  db.execute(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows[0]);
  });
});


app.get("/suppliers-f", (req, res) => {
  const sql = `
    SELECT * FROM Suppliers
    WHERE SupplierName LIKE 'F%'
  `;

  db.execute(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


app.get("/never-sold", (req, res) => {
  const sql = `
    SELECT * FROM Products
    WHERE ProductID NOT IN (
      SELECT DISTINCT ProductID FROM Sales
    )
  `;

  db.execute(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


app.get("/sales-details", (req, res) => {
  const sql = `
    SELECT P.ProductName, S.SaleDate
    FROM Sales S
    JOIN Products P ON S.ProductID = P.ProductID
  `;

  db.execute(sql, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


app.post("/create-store-manager", (req, res) => {
  const sql = `
    CREATE USER 'store_manager'@'localhost'
    IDENTIFIED BY '1234'
  `;

  db.execute(sql, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error creating user",
        error: err.message
      });
    }

    res.json({ message: "store_manager user created" });
  });
});


app.post("/drop-store-manager", (req, res) => {
  const sql = `
    DROP USER IF EXISTS 'store_manager'@'localhost'
  `;

  db.execute(sql, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error dropping user",
        error: err.message
      });
    }

    res.json({ message: "store_manager dropped if existed" });
  });
});


app.post("/grant-basic-permissions", (req, res) => {
  const sql = `
    GRANT SELECT, INSERT, UPDATE
    ON store_db.*
    TO 'store_manager'@'localhost'
  `;

  db.execute(sql, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error granting permissions",
        error: err.message
      });
    }

    res.json({ message: "SELECT, INSERT, UPDATE granted" });
  });
});




app.post("/revoke-update", (req, res) => {
  const sql = `
    REVOKE UPDATE ON store_db.*
    FROM 'store_manager'@'localhost'
  `;

  db.execute(sql, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "UPDATE permission revoked" });
  });
});


app.post("/grant-delete-sales", (req, res) => {
  const sql = `
    GRANT DELETE
    ON store_db.Sales
    TO 'store_manager'@'localhost'
  `;

  db.execute(sql, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error granting DELETE on Sales",
        error: err.message
      });
    }

    res.json({ message: "DELETE granted on Sales table" });
  });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});
