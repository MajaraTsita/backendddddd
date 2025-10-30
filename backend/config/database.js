const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    db.run(`
      CREATE TABLE IF NOT EXISTS Attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        employeeName TEXT NOT NULL,
        employeeID TEXT NOT NULL,
        date DATE NOT NULL,
        status TEXT NOT NULL CHECK(status IN ('Present', 'Absent')),
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `, (err) => {
      if (err) {
        reject(err);
      } else {
        console.log('Database initialized successfully');
        
        // Display all existing data when server starts
        displayAllAttendance();
        resolve();
      }
    });
  });
};

// Function to display all attendance records in terminal
const displayAllAttendance = () => {
  db.all(`SELECT * FROM Attendance ORDER BY date DESC, createdAt DESC`, [], (err, rows) => {
    if (err) {
      console.error('Error fetching attendance records:', err);
    } else {
      console.log('\n=== CURRENT ATTENDANCE RECORDS ===');
      if (rows.length === 0) {
        console.log('No attendance records found.');
      } else {
        rows.forEach((row, index) => {
          console.log(`\nRecord ${index + 1}:`);
          console.log(`  ID: ${row.id}`);
          console.log(`  Employee: ${row.employeeName} (${row.employeeID})`);
          console.log(`  Date: ${row.date}`);
          console.log(`  Status: ${row.status}`);
          console.log(`  Created: ${row.createdAt}`);
        });
      }
      console.log('===================================\n');
    }
  });
};

// Function to display when new record is added
const displayNewRecord = (record) => {
  console.log('\n🎉 NEW ATTENDANCE RECORD ADDED:');
  console.log(`  Employee: ${record.employeeName} (${record.employeeID})`);
  console.log(`  Date: ${record.date}`);
  console.log(`  Status: ${record.status}`);
  console.log('===================================\n');
};

module.exports = { db, initializeDatabase, displayAllAttendance, displayNewRecord };