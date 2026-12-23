# EyeROV Equipment Tracker

A full-stack web application for managing and tracking equipment efficiently. The application allows users to add, view, update, and delete equipment records with real-time updates across multiple browser tabs.

## Features

- User Login Authentication
- Add New Equipment
- View Equipment List
- Edit Equipment Details
- Delete Equipment
- Manage Equipment Status
- Real-Time Updates using Socket.IO
- SQLite Database Integration
- Responsive User Interface

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- SQLite

**Real-Time Communication**
- Socket.IO

**Authentication**
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
equipment-tracker/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── sockets/
│   └── server.js
├── frontend/
│   ├── css/
│   ├── js/
│   ├── index.html
│   └── login.html
├── database/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/thiruvenkatesh59/EyeROV-Equipment-Tracker.git
```

### 2. Open the Project Folder

```bash
cd EyeROV-Equipment-Tracker
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a reference.

Add your own JWT secret and port configuration.

### 5. Start the Application

```bash
node backend/server.js
```

### 6. Open in Browser

```text
http://localhost:5000
```

## Demo Login

- Username: `admin`
- Password: `Admin@123`

*These are demonstration credentials for the current project implementation.*

## Real-Time Functionality

Socket.IO enables real-time equipment updates. When equipment information is added, edited, or deleted, connected browser tabs receive updates automatically.

## Future Enhancements

- Role-based user access
- Advanced equipment search and filtering
- Improved reporting and analytics
- Docker-based deployment

## Author

**Thiruvenkatesh**

## Project

EyeROV Equipment Tracker – Full Stack Development Take-Home Assignment
## Screenshots

### Login Page
![Login Page](screenshots/LOGIN.png)

### Equipment Dashboard
![Dashboard](screenshots/DASHBOARD.png)

### Add Equipment
![Add Equipment](screenshots/ADD-EQUIPMENT.png)

### Save Equipment
![Save Equipment](screenshots/SAVE-EQUIOMENT.png)

### Update Equipment
![Update Equipment](screenshots/update%20live.png)

### Delete Equipment
![Delete Equipment](screenshots/DELETE.png)
## Demo Video

[Watch Equipment Tracker Demo](https://drive.google.com/file/d/1seiGM97alTtY2kivl7IJqxFLOaNETr5x/view?usp=drive_link)