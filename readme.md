## 📁 Updated Lean Project Folder Structure
online-booking-system/
├── public/                      # Frontend assets
│   ├── index.html              # Booking form page
│   ├── dashboard.html          # Admin dashboard page
│   ├── styles.css              # Shared styling (responsive + layout)
│   ├── script.js               # Booking form logic
│   ├── dashboard.js            # Dashboard interactivity + view switching
│   └── assets/                 # Icons, logos, optional images
│       └── hamburger.svg
│
├── data/                       # Local storage
│   └── bookings.json           # Stores all booking entries
│
├── config/                     # Configurable settings
│   └── reminder.json           # Stores reminder delay (e.g., 5 or 10 minutes)
│
├── routes/                     # Modular route handlers
│   ├── booking.js              # POST /book logic (save + message + reminder)
│   └── dashboard.js            # GET /api/bookings and other dashboard APIs
│
├── utils/                      # Helper functions
│   ├── sendMessage.js          # Simulated messaging logic (console or API)
│   └── reminderScheduler.js    # Delayed reminder logic
│
├── server.js                   # Main Express server
├── package.json                # Node.js dependencies
└── README.md                   # Project overview and setup instructions