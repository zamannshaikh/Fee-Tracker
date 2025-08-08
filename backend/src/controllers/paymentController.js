import Payment from "../models/payment.model.js";

export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ date: -1 }); // latest first
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

export const createPayment = async (req, res) => {
  try {
    const newPayment = new Payment(req.body);
    const saved = await newPayment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
