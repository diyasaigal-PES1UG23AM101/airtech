const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Complaint = require('../models/Complaint');
const User = require('../models/User');

// Create complaint (Complainer only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'complainer') {
      return res.status(403).json({ message: 'Only complainers can create complaints' });
    }

    const { company, machineId, machineName, description } = req.body;

    if (!company || !machineId || !machineName || !description) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    if (!['airtech', 'chuckmatic'].includes(company)) {
      return res.status(400).json({ message: 'Invalid company selected' });
    }

    const complaint = new Complaint({
      complainerId: req.user.userId,
      complainerName: req.user.name,
      company,
      machineId,
      machineName,
      description,
      status: 'pending'
    });

    await complaint.save();
    res.status(201).json(complaint);
  } catch (error) {
    console.error('Create complaint error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all complaints for complainer
router.get('/my-complaints', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'complainer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const complaints = await Complaint.find({ complainerId: req.user.userId })
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    console.error('Get complaints error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all complaints (Maintainer only)
router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'maintainer') {
      return res.status(403).json({ message: 'Only maintainers can view all complaints' });
    }

    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    console.error('Get all complaints error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update complaint status (Maintainer only)
router.put('/:id/status', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'maintainer') {
      return res.status(403).json({ message: 'Only maintainers can update status' });
    }

    const { status } = req.body;
    if (!['pending', 'in progress', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    await complaint.save();
    res.json(complaint);
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Assign maintainer to complaint
router.put('/:id/assign', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'maintainer') {
      return res.status(403).json({ message: 'Only maintainers can assign' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.maintainerAssigned = true;
    complaint.maintainerName = req.user.name;
    complaint.maintainerId = req.user.userId;
    
    await complaint.save();
    res.json(complaint);
  } catch (error) {
    console.error('Assign maintainer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Unassign maintainer from complaint
router.put('/:id/unassign', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'maintainer') {
      return res.status(403).json({ message: 'Only maintainers can unassign' });
    }

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.maintainerAssigned = false;
    complaint.maintainerName = null;
    complaint.maintainerId = null;
    
    await complaint.save();
    res.json(complaint);
  } catch (error) {
    console.error('Unassign maintainer error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

