import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:8080',
  credentials: true
}));
app.use(express.json());

// Create email transporter - Gmail specific
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Finax Booking API is running!' });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Booking email endpoint
app.post('/api/send-booking-email', async (req, res) => {
  try {
    const {
      email,
      firstName,
      lastName,
      phone,
      city,
      address,
      sessionType,
      location,
      date,
      time,
      notes,
    } = req.body;

    // Validate required fields
    if (!email || !firstName || !lastName || !phone || !city || !address || !sessionType) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    // Format time to display AM/PM
    const formatTime = (timeString) => {
      if (!timeString) return '';
      const [hours, minutes] = timeString.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    };

    // Email content for business owner
    const ownerEmailContent = `
      <h2>New Booking Request</h2>
      <p>You have received a new booking request from your website.</p>
      
      <h3>Client Information:</h3>
      <ul>
        <li><strong>Name:</strong> ${firstName} ${lastName}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Phone:</strong> ${phone}</li>
        <li><strong>City:</strong> ${city}</li>
        <li><strong>Address:</strong> ${address}</li>
      </ul>
      
      <h3>Booking Details:</h3>
      <ul>
        <li><strong>Session Type:</strong> ${sessionType}</li>
        <li><strong>Location Preference:</strong> ${location}</li>
        ${date ? `<li><strong>Preferred Date:</strong> ${date}</li>` : ''}
        ${time ? `<li><strong>Preferred Time:</strong> ${formatTime(time)}</li>` : ''}
      </ul>
      
      ${notes ? `<h3>Additional Notes:</h3><p>${notes}</p>` : ''}
      
      <p><em>Please contact the client to confirm the appointment.</em></p>
    `;

    // Email content for client confirmation
    const clientEmailContent = `
      <h2>Booking Request Received</h2>
      <p>Dear ${firstName},</p>
      
      <p>Thank you for choosing Finax Professional Makeup! We have received your booking request with the following details:</p>
      
      <h3>Your Booking Details:</h3>
      <ul>
        <li><strong>Session Type:</strong> ${sessionType}</li>
        <li><strong>Location:</strong> ${location}</li>
        <li><strong>City:</strong> ${city}</li>
        <li><strong>Address:</strong> ${address}</li>
        ${date ? `<li><strong>Date:</strong> ${date}</li>` : ''}
        ${time ? `<li><strong>Time:</strong> ${formatTime(time)}</li>` : ''}
      </ul>
      
      ${notes ? `<p><strong>Your Notes:</strong> ${notes}</p>` : ''}
      
      <p>We will contact you shortly at <strong>${phone}</strong> to confirm your appointment.</p>
      
      <p>Best regards,<br/>Finafusion Makeup Team</p>
    `;

    // Send email to business owner
    await transporter.sendMail({
      from: `"FinaFusion Booking System" <${process.env.EMAIL_USER}>`,
      to: process.env.RECIPIENT_EMAIL,
      subject: `New Booking Request - ${firstName} ${lastName}`,
      html: ownerEmailContent,
    });

    // Send confirmation email to client
    await transporter.sendMail({
      from: `"Finafusion Makeup" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Booking Request Confirmation - Finafusion Makeup',
      html: clientEmailContent,
    });

    res.json({
      success: true,
      message: 'Booking emails sent successfully'
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send booking email',
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Frontend URL: ${process.env.FRONTEND_URL}`);
});
