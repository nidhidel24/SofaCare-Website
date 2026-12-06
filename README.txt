SOFACARE REACT CLICKABLE PROTOTYPE
==================================

WHAT IS INCLUDED
- Customer home page
- Services and sample pricing
- How it works page
- Clickable booking form
- Demo login screen
- Admin dashboard with status updates and manual partner assignment
- Partner demo page with job progress updates
- Responsive layout for desktop and mobile

IMPORTANT
This is a FRONTEND PROTOTYPE only. It does not include Java Spring Boot,
MongoDB, real customer authentication, real OTP/SMS, WhatsApp messages,
online payments, or live GPS tracking. Demo bookings are saved in the
browser's localStorage on the same computer/browser.

HOW TO RUN ON WINDOWS
1. Extract the ZIP file.
2. Open the extracted folder in File Explorer.
3. Click the folder address bar, type cmd, and press Enter.
4. In the terminal, run:

   npm install

5. After installation finishes, run:

   npm run dev

6. Open the local address shown by Vite, usually:
   http://localhost:5173/

REQUIREMENTS
- Node.js and npm installed on your computer.
- Internet is required once for npm package installation and to load
  the optional Google font / Unsplash hero photo.

IF YOU SEE "package.json NOT FOUND"
Make sure the terminal is opened inside the extracted
sofacare-react-prototype folder (the folder containing package.json).
Do not run npm commands from its parent folder.

TO RESET DEMO BOOKINGS
Open the browser developer console and run:
localStorage.removeItem('sofacare-bookings')
Then refresh the page.
