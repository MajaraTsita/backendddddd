const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const { displayNewRecord } = require('../config/database');

// POST - Add new attendance record
router.post('/', (req, res) => {
  try {
    const { employeeName, employeeID, date, status } = req.body;

    // Validation
    if (!employeeName || !employeeID || !date || !status) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!['Present', 'Absent'].includes(status)) {
      return res.status(400).json({ error: 'Status must be Present or Absent' });
    }

    Attendance.create({ employeeName, employeeID, date, status }, (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to create attendance record' });
      }
      
      // Display the new record in terminal
      const newRecord = {
        employeeName,
        employeeID,
        date,
        status,
        id: result.id
      };
      displayNewRecord(newRecord);
      
      res.status(201).json({ 
        message: 'Attendance recorded successfully', 
        id: result.id 
      });
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET - Retrieve all attendance records
router.get('/', (req, res) => {
  try {
    Attendance.getAll((err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch attendance records' });
      }
      res.json(rows);
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE - Remove an attendance record
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    Attendance.delete(id, (err) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to delete attendance record' });
      }
      res.json({ message: 'Attendance record deleted successfully' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET - Search attendance records
router.get('/search', (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    Attendance.search(q, (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to search attendance records' });
      }
      res.json(rows);
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET - Filter by date
router.get('/filter', (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ error: 'Date is required for filtering' });
    }
    Attendance.getByDate(date, (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to filter attendance records' });
      }
      res.json(rows);
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;