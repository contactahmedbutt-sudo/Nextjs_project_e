const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/auth');

// Load Blog model
const Blog = require('../models/Blog');

// Blog page
router.get('/', (req, res) => {
  const search = req.query.search;
  let query = {};
  if (search) {
    query = { $or: [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } }
    ] };
  }
  Blog.find(query)
    .populate('author')
    .sort({ date: -1 })
    .then(blogs => {
      res.render('blog', { blogs, query: search });
    })
    .catch(err => console.log(err));
});

// Add blog post (dashboard)
router.post('/add', ensureAuthenticated, (req, res) => {
  const { title, content } = req.body;
  const newBlog = new Blog({
    title,
    content,
    author: req.user.id
  });

  newBlog.save()
    .then(() => {
      req.flash('success_msg', 'Blog post added');
      res.redirect('/users/dashboard');
    })
    .catch(err => console.log(err));
});

// Delete blog post
router.post('/:id/delete', ensureAuthenticated, (req, res) => {
  Blog.findById(req.params.id).then(blog => {
    if (blog.author.toString() !== req.user.id.toString()) {
      req.flash('error_msg', 'Not authorized');
      res.redirect('/users/dashboard');
    } else {
      blog.deleteOne().then(() => {
        req.flash('success_msg', 'Blog post deleted');
        res.redirect('/users/dashboard');
      });
    }
  }).catch(err => console.log(err));
});

module.exports = router;