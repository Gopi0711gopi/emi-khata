const express = require('express');
const db = require('../database');
const router = express.Router();

// EMI Calculator
router.post('/calculate', (req, res) => {
  const { loanAmount, installments, emiAmount, mode } = req.body;
  
  let result;
  
  switch (mode) {
    case 'emi':
      if (!loanAmount || !installments) {
        return res.status(400).json({ error: 'Loan amount and installments required' });
      }
      result = Math.ceil(loanAmount / installments);
      break;
      
    case 'loan':
      if (!emiAmount || !installments) {
        return res.status(400).json({ error: 'EMI amount and installments required' });
      }
      result = emiAmount * installments;
      break;
      
    case 'installments':
      if (!loanAmount || !emiAmount) {
        return res.status(400).json({ error: 'Loan amount and EMI amount required' });
      }
      result = Math.ceil(loanAmount / emiAmount);
      break;
      
    default:
      return res.status(400).json({ error: 'Invalid calculation mode' });
  }
  
  res.json({ result, mode });
});

// Create new loan
router.post('/loans', async (req, res) => {
  try {
    const { customer_id, amount, emi_amount, total_installments, start_date } = req.body;
    
    if (!customer_id || !amount || !emi_amount || !total_installments || !start_date) {
      return res.status(400).json({ error: 'All loan fields are required' });
    }
    
    const loan = await db.createLoan({
      customer_id,
      amount,
      emi_amount,
      total_installments,
      start_date
    });
    
    res.status(201).json(loan);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add payment
router.post('/payments', async (req, res) => {
  try {
    const { loan_id, amount, payment_date, installment_number } = req.body;
    
    if (!loan_id || !amount || !payment_date || !installment_number) {
      return res.status(400).json({ error: 'All payment fields are required' });
    }
    
    const payment = await db.addPayment({
      loan_id,
      amount,
      payment_date,
      installment_number
    });
    
    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
