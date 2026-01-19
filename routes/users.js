const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const passport = require('passport');
const multer = require('multer');

// Load User model
const User = require('../models/User');
const Blog = require('../models/Blog');
const Slider = require('../models/Slider');

// Load auth middleware
const { ensureAuthenticated } = require('../middleware/auth');

// Multer setup for slider images
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images/slider/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Login Page
router.get('/login', (req, res) => {
  res.render('login');
});

// Register Page
router.get('/register', (req, res) => {
  res.render('register');
});

// Register Handle
router.post('/register', (req, res) => {
  const { username, email, password, password2 } = req.body;
  let errors = [];

  if (!username || !email || !password || !password2) {
    errors.push({ msg: 'Please enter all fields' });
  }

  if (password != password2) {
    errors.push({ msg: 'Passwords do not match' });
  }

  if (password.length < 6) {
    errors.push({ msg: 'Password must be at least 6 characters' });
  }

  if (errors.length > 0) {
    res.render('register', {
      errors,
      username,
      email,
      password,
      password2
    });
  } else {
    User.findOne({ email: email }).then(user => {
      if (user) {
        errors.push({ msg: 'Email already exists' });
        res.render('register', {
          errors,
          username,
          email,
          password,
          password2
        });
      } else {
        const newUser = new User({
          username,
          email,
          password
        });

        bcrypt.genSalt(10, (err, salt) => {
          bcrypt.hash(newUser.password, salt, (err, hash) => {
            if (err) throw err;
            newUser.password = hash;
            newUser
              .save()
              .then(user => {
                req.flash(
                  'success_msg',
                  'You are now registered and can log in'
                );
                res.redirect('/users/login');
              })
              .catch(err => console.log(err));
          });
        });
      }
    });
  }
});

// Login Handle
router.post('/login', (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: '/users/dashboard',
    failureRedirect: '/users/login',
    failureFlash: true
  })(req, res, next);
});

// Logout Handle
router.get('/logout', (req, res) => {
  req.logout();
  req.flash('success_msg', 'You are logged out');
  res.redirect('/users/login');
});

// Dashboard
router.get('/dashboard', ensureAuthenticated, (req, res) => {
  Blog.find({ author: req.user._id }).sort({ date: -1 }).then(blogs => {
    Slider.find().sort({ order: 1 }).then(sliders => {
      res.render('dashboard', { blogs, sliders });
    });
  }).catch(err => console.log(err));
});

// Upload slider image
router.post('/dashboard/upload-slider', ensureAuthenticated, upload.single('sliderImage'), (req, res) => {
  const { title, description } = req.body;
  const newSlider = new Slider({
    image: '/images/slider/' + req.file.filename,
    title,
    description
  });
  newSlider.save().then(() => {
    req.flash('success_msg', 'Slider image added');
    res.redirect('/users/dashboard');
  }).catch(err => console.log(err));
});

module.exports = router;