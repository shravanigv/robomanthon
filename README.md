# Leave Management System (MVP)

A beginner-friendly Leave Management System built with HTML, CSS, and Vanilla JavaScript.

## Features

- Single login page with role-based redirection
- Employee dashboard with leave application flow
- HR dashboard to view all leave requests
- Access control on each page
- LocalStorage-based session and leave request storage

## Hardcoded Credentials

### Employees

- `emp1@gmail.com` / `1234`
- `emp2@gmail.com` / `1234`
- ...
- `emp10@gmail.com` / `1234`

### HR

- `hr@gmail.com` / `admin123`

## Project Structure

```text
leave-management-system/
├── index.html
├── dashboard.html
├── apply.html
├── hr.html
├── css/
│   └── styles.css
├── js/
│   ├── auth.js
│   ├── dashboard.js
│   ├── apply.js
│   └── hr.js
├── .gitignore
└── README.md
```

## How to Run

Open `index.html` in your browser.

## Notes

- Data is saved in browser `localStorage`
- Logout clears localStorage and returns to login page
