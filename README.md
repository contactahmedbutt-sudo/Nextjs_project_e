# SimpleWe - Basic Full-Stack Website

A comprehensive full-stack website built with Node.js, Express, MongoDB, Bootstrap, and EJS. This project demonstrates fundamental concepts in web development, including user authentication, database management, file uploads, and email sending.

## 🚀 Features

- **Home Page**: Dynamic image slider, about section, search bar, calendar, and featured posts
- **User Authentication**: Secure login/register system with Passport.js
- **Dashboard**: Add blog posts, upload slider images, manage content
- **Blog System**: Create, view, search, and delete blog posts
- **Contact Form**: Send emails directly to your inbox
- **Responsive Design**: Bootstrap-based mobile-friendly interface
- **File Uploads**: Image upload functionality for sliders

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: Passport.js (Local Strategy)
- **Frontend**: EJS templating, Bootstrap 5
- **File Handling**: Multer for uploads
- **Email**: Nodemailer for contact form
- **Session Management**: Express Session

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally)
- Git

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/contactahmedbutt-sudo/Nextjs_project_e.git
   cd Nextjs_project_e
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB**
   Ensure MongoDB is running on your system (default port 27017)

4. **Configure Email (Optional)**
   For contact form emails, update `routes/index.js` with your Gmail credentials:
   ```javascript
   const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth: {
       user: 'your-gmail@gmail.com',
       pass: 'your-app-password' // Generate from Google Account settings
     }
   });
   ```

5. **Run the application**
   ```bash
   npm start
   ```

6. **Access the website**
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
simplewe/
├── models/              # Database models (User, Blog, Slider)
├── routes/              # API route handlers
│   ├── index.js        # Home, about, contact routes
│   ├── users.js        # Authentication routes
│   └── blog.js         # Blog management routes
├── views/               # EJS templates
├── public/              # Static assets
│   ├── css/            # Stylesheets
│   ├── js/             # JavaScript files
│   └── images/         # Image assets
├── middleware/          # Custom middleware
├── config/              # Configuration files
├── server.js            # Main application file
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## 🎯 Usage

1. **Register/Login**: Create an account or log in
2. **Dashboard**: Access user dashboard to manage content
3. **Add Posts**: Create blog posts from dashboard
4. **Upload Images**: Add slider images for the home page
5. **Contact**: Use the contact form to send messages
6. **Search**: Use the search bar to find blog posts

## 🤝 Contributing

This is a learning project. Feel free to fork, modify, and use it for your own learning purposes!

## 📄 License

This project is open source and available under the [ISC License](LICENSE).

## 📞 Contact

For questions or feedback, use the contact form in the application or reach out via GitHub.

---

**Repository**: [https://github.com/contactahmedbutt-sudo/Nextjs_project_e](https://github.com/contactahmedbutt-sudo/Nextjs_project_e)