# PIO W.L.L - Facility Management Website

A complete full-stack website for PIO W.L.L, a Qatar-based facility management and service company.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- Email account for SMTP (Gmail, Outlook, etc.)

### Installation

1. **Clone or download the project**
   ```bash
   cd "Elite Edge For Facility Management Service"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example file
   cp env.example .env
   
   # Edit .env with your settings
   ```

4. **Set up MongoDB**
   - **Local**: Ensure MongoDB is running
   - **Atlas**: Get your connection string from MongoDB Atlas

5. **Configure Email (Gmail Example)**
   - Go to Google Account → Security
   - Enable 2-Step Verification
   - Generate App Password
   - Add to `.env` file

6. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

7. **Visit the website**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
├── public/                 # Frontend files
│   ├── index.html         # Main HTML page
│   ├── styles.css         # CSS styles
│   ├── script.js          # JavaScript
│   ├── js/
│   │   └── validation.js  # Form validation utilities
│   ├── images/            # Images and placeholders
│   └── favicon.ico        # Site favicon
│
├── routes/                 # Express routes
│   ├── contact.js         # Contact form API
│   ├── resume.js          # Resume upload API
│   └── applicant.js       # Applicant management
│
├── models/                 # MongoDB models
│   ├── Contact.js         # Contact schema
│   └── Applicant.js       # Applicant schema
│
├── config/                 # Configuration files
│   └── email.js           # Nodemailer setup
│
├── uploads/               # File uploads directory
│   └── resumes/           # Resume files
│
├── views/                 # Template views (if needed)
│
├── server.js              # Express server entry point
├── package.json           # Dependencies
├── .env                   # Environment variables (create from env.example)
└── README.md             # This file
```

## ⚙️ Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
# Local MongoDB:
MONGODB_URI=mongodb://localhost:27017/pio-wll

# MongoDB Atlas (Cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pio-wll?retryWrites=true&w=majority

# Email Configuration (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin Email (for receiving notifications)
ADMIN_EMAIL=admin@pio-wll.qa
```

## 📧 Email Setup

### Gmail Setup
1. Enable 2-Step Verification in your Google Account
2. Generate an App Password:
   - Go to: Google Account → Security → 2-Step Verification → App passwords
   - Select "Mail" and generate password
   - Use this password in `SMTP_PASS`

### Other Email Providers
Update `SMTP_HOST`, `SMTP_PORT`, and `SMTP_SECURE` accordingly:
- **Outlook**: `smtp-mail.outlook.com`, port `587`
- **Yahoo**: `smtp.mail.yahoo.com`, port `587`
- **Custom SMTP**: Use your provider's settings

## 🎯 Features

### Frontend
- ✅ Modern, responsive design (White + Dark Blue + Gold)
- ✅ Smooth animations and transitions
- ✅ Rounded cards and elegant UI
- ✅ Client-side form validation
- ✅ Real-time error messages
- ✅ Mobile-friendly navigation

### Backend
- ✅ Express.js RESTful API
- ✅ MongoDB database integration
- ✅ Nodemailer email service
- ✅ File upload (Multer) for resumes
- ✅ Server-side validation
- ✅ Error handling

### Forms
- ✅ Contact form with validation
- ✅ Resume upload form (PDF/DOCX)
- ✅ Success/error message display
- ✅ Form data saved to MongoDB

## 📡 API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all submissions (admin)
- `GET /api/contact/:id` - Get single submission

### Resume Upload
- `POST /api/send-resume` - Upload resume and send to Theeban@outlook.de
- `GET /api/applicant` - Get all applications (admin)
- `GET /api/applicant/:id` - Get single application

### Health Check
- `GET /api/health` - Server status

## 🔒 Form Validation

### Client-Side Validation
- Name: 2-100 characters, letters only
- Email: Valid email format
- Phone: Valid phone format (optional)
- Message: 10-2000 characters
- Resume: PDF/DOCX only, max 10MB

### Server-Side Validation
- Express-validator for all inputs
- File type and size validation
- Email format validation
- Required field checks

## 📝 File Upload

- **Location**: `uploads/resumes/`
- **Allowed Types**: PDF, DOCX
- **Max Size**: 10MB
- **Naming**: Unique timestamp-based filenames

## 🎨 Design

- **Color Scheme**: White + Dark Blue (#0a1929) + Gold (#d4af37)
- **Typography**: Inter (body) + Playfair Display (headings)
- **Cards**: Rounded corners (24px border-radius)
- **Animations**: Smooth transitions and hover effects

## 🛠️ Development

### Running in Development
```bash
npm run dev
```
Uses nodemon for auto-reload on file changes.

### Running in Production
```bash
npm start
```

### Building for Production
1. Set `NODE_ENV=production` in `.env`
2. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name pio-wll
   ```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running (local) or connection string is correct (Atlas)
- Check network/firewall settings
- Verify credentials in `.env`

### Email Not Sending
- Verify SMTP credentials
- For Gmail, ensure App Password is used (not regular password)
- Check spam folder
- Verify SMTP host and port settings

### File Upload Issues
- Ensure `uploads/resumes/` directory has write permissions
- Check file size limits (10MB)
- Verify file type is PDF or DOCX

### Port Already in Use
- Change `PORT` in `.env` to another number (e.g., 3001)

## 📦 Dependencies

### Production
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `nodemailer` - Email service
- `multer` - File upload handling
- `express-validator` - Form validation
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variables

### Development
- `nodemon` - Auto-reload server

## 📄 License

© 2024 PIO W.L.L. All rights reserved.

## 📞 Support

For issues or questions, please contact:
- Email: info@pio-wll.qa
- Location: Doha, Qatar

---

**Built with ❤️ for PIO W.L.L**
