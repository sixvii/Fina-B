# Finax Booking Backend

Backend server for handling booking email notifications.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure your `.env` file with your email credentials:
   - For Gmail: Enable 2-factor authentication and create an App Password
   - Update `EMAIL_USER` and `EMAIL_PASS` with your credentials
   - Set `RECIPIENT_EMAIL` to where you want to receive bookings

4. Run the server:
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

## Gmail Setup

1. Go to Google Account settings
2. Enable 2-Factor Authentication
3. Go to Security > App Passwords
4. Generate a new app password for "Mail"
5. Use this password in your `.env` file as `EMAIL_PASS`

## Deployment to Render

1. Push your code to GitHub
2. Go to [Render](https://render.com)
3. Create new Web Service
4. Connect your repository
5. Set build command: `npm install`
6. Set start command: `npm start`
7. Add environment variables from `.env` file
8. Deploy!

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check
- `POST /api/send-booking-email` - Send booking email

## Example Request

```json
POST /api/send-booking-email
{
  "email": "client@example.com",
  "firstName": "Jane",
  "lastName": "Doe",
  "phone": "+234 123 456 7890",
  "city": "Lagos",
  "address": "123 Main St",
  "sessionType": "bridal",
  "location": "studio",
  "date": "2026-02-14",
  "time": "10:00",
  "notes": "Special request..."
}
```
