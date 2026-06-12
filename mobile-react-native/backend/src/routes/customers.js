const express = require('express');
const db = require('../database');
const router = express.Router();

// Get all customers
router.get('/', async (req, res) => {
  try {
    const customers = await db.getCustomers();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get customer by ID
router.get('/:id', async (req, res) => {
  try {
    const customer = await db.getCustomer(req.params.id);
    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new customer
router.post('/', async (req, res) => {
  try {
    const { name, phone, address, photo } = req.body;
    
    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required' });
    }
    
    const customer = await db.createCustomer({ name, phone, address, photo });
    res.status(201).json(customer);
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      res.status(400).json({ error: 'Phone number already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Get customer loans
router.get('/:id/loans', async (req, res) => {
  try {
    const loans = await db.getCustomerLoans(req.params.id);
    res.json(loans);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
