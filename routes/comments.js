const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Complaint = require('../models/Complaint');

// Add comment to complaint (Maintainer only)
router.post('/:complaintId', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'maintainer') {
      return res.status(403).json({ message: 'Only maintainers can add comments' });
    }

    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const complaint = await Complaint.findById(req.params.complaintId);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.comments.push({
      text,
      author: req.user.name
    });

    await complaint.save();
    res.json(complaint);
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get comments for a complaint
router.get('/:complaintId', auth, async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.complaintId);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    // Check access: complainers can only see their own complaints, maintainers can see all
    if (req.user.userType === 'complainer' && complaint.complainerId !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(complaint.comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

