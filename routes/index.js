const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const Slider = require('../models/Slider');
const Blog = require('../models/Blog');

// Email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-gmail@gmail.com', // replace with your Gmail
    pass: 'your-app-password' // use app password
  }
});

// Home page
router.get('/', (req, res) => {
  Promise.all([
    Slider.find().sort({ order: 1 }),
    Blog.find().populate('author').sort({ date: -1 }).limit(3)
  ]).then(([sliders, featuredPosts]) => {
    res.render('home', { sliders, featuredPosts });
  }).catch(err => console.log(err));
});

// About page
router.get('/about', (req, res) => {
  res.render('about');
});

// Contact page
router.get('/contact', (req, res) => {
  res.render('contact');
});

// Handle contact form
router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    from: email, // sender address
    to: 'abuttahmed@icloud.com', // recipient
    subject: 'New Contact Message from SimpleWe',
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      req.flash('error_msg', 'Failed to send message');
      res.redirect('/contact');
    } else {
      console.log('Email sent: ' + info.response);
      req.flash('success_msg', 'Message sent successfully');
      res.redirect('/contact');
    }
  });
});

module.exports = router;