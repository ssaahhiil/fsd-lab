

### **1️⃣ Create a Table**

```sql
-- Use your database first
USE school;

-- Create a table named 'students'
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    age INT,
    grade VARCHAR(10)
);
```

---

### **2️⃣ Insert Data into Table**

```sql
-- Insert single row
INSERT INTO students (name, age, grade) VALUES ('Sahil', 19, 'A');

-- Insert multiple rows
INSERT INTO students (name, age, grade) VALUES
('Alisha', 22, 'B'),
('Arfa', 15, 'A'),
('Rahul', 20, 'C');
```

---

### **3️⃣ Update Data in Table**

```sql
-- Update a single column
UPDATE students
SET age = 21
WHERE name = 'Rahul';

-- Update multiple columns
UPDATE students
SET age = 20, grade = 'B+'
WHERE name = 'Arfa';
```

---

### **4️⃣ Verify Table Data**

```sql
SELECT * FROM students;
```

This will display all rows with updated values.

---

### ✅ Summary:

| Operation    | Query Example                                          |
| ------------ | ------------------------------------------------------ |
| Create Table | `CREATE TABLE students (...)`                          |
| Insert Data  | `INSERT INTO students (name, age, grade) VALUES (...)` |
| Update Data  | `UPDATE students SET age=21 WHERE name='Rahul';`       |
| Read Data    | `SELECT * FROM students;`                              |

