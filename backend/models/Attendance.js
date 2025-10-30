const { db } = require('../config/database');

class Attendance {
  static create(attendanceData, callback) {
    const { employeeName, employeeID, date, status } = attendanceData;
    const sql = `INSERT INTO Attendance (employeeName, employeeID, date, status) 
                 VALUES (?, ?, ?, ?)`;
    
    db.run(sql, [employeeName, employeeID, date, status], function(err) {
      callback(err, { id: this.lastID });
    });
  }

  static getAll(callback) {
    const sql = `SELECT * FROM Attendance ORDER BY date DESC, createdAt DESC`;
    db.all(sql, [], callback);
  }

  static delete(id, callback) {
    const sql = `DELETE FROM Attendance WHERE id = ?`;
    db.run(sql, [id], callback);
  }

  static search(query, callback) {
    const sql = `SELECT * FROM Attendance 
                 WHERE employeeName LIKE ? OR employeeID LIKE ? 
                 ORDER BY date DESC`;
    const searchTerm = `%${query}%`;
    db.all(sql, [searchTerm, searchTerm], callback);
  }

  static getByDate(date, callback) {
    const sql = `SELECT * FROM Attendance WHERE date = ? ORDER BY employeeName`;
    db.all(sql, [date], callback);
  }
}

module.exports = Attendance;