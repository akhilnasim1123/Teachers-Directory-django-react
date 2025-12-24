# Teacher Directory - Project Documentation

## 📄 Overview

**Teacher Directory** is a full-stack web application designed to simplify the management of educational staff records. It provides a centralized platform for creating, viewing, and organizing teacher profiles. The application serves two main types of users:
1.  **Public Users**: Can browse the directory, search for teachers, and view professional details.
2.  **Administrators**: Have secure access to manage data, including adding new teachers, updating existing profiles, and performing bulk data imports.

This project demonstrates a modern architecture using **Django** for a robust, secure backend and **React** for a responsive, dynamic user interface.

---

## ✨ Key Features

### 1. Interactive Directory
- **Card View**: Teachers are displayed in a clean grid layout.
- **Infinite Scroll**: Seamlessly browse through large lists of teachers without page reloads.
- **Responsive Design**: Optimization for desktops, tablets, and mobile devices.

### 2. Powerful Search & Filter
- **Alphabetical Filter**: A quick-access strip allows filtering teachers by their last name (A-Z).
- **Subject Search**: Users can type to instantly find teachers who teach specific subjects (e.g., "Mathematics", "Physics").

### 3. Comprehensive Profiles
- Clicking on a teacher reveals their full profile, including:
    - Profile Information (Image, Name, Email)
    - Subjects Taught
    - Office Location / Contact Info

### 4. Administrative Management
- **Secure Login**: Authentication system to protect sensitive actions.
- **Add/Edit Teachers**: Simple forms to create or update teacher details manually.
- **Bulk Import**: A powerful feature allowing administrators to upload a CSV file (for data) and a ZIP file (for profile images) to add hundreds of teachers at once.

---

## 🚀 Setup & Installation Guide

If you wish to run this project on your local machine, please follow the steps below.

### System Requirements
- **Python** (v3.8 or newer)
- **Node.js** (v14 or newer)

### Step 1: Backend (Server) Setup

1.  Open your terminal/command prompt.
2.  Navigate to the `backend` folder provided in the source code.
3.  Set up a virtual environment to keep dependencies isolated:
    ```bash
    python -m venv venv
    # Activate it:
    # Windows: venv\Scripts\activate
    # Mac/Linux: source venv/bin/activate
    ```
4.  Install the required Python libraries:
    ```bash
    pip install -r requirements.txt
    ```
5.  Initialize the database:
    ```bash
    python manage.py migrate
    ```
6.  Create an administrator account (for yourself):
    ```bash
    python manage.py createsuperuser
    ```
7.  Start the server:
    ```bash
    python manage.py runserver
    ```
    *The server will run on http://localhost:8000*

### Step 2: Frontend (Client) Setup

1.  Open a **new** terminal window.
2.  Navigate to the `frontend` folder.
3.  Install the necessary JavaScript packages:
    ```bash
    npm install
    ```
4.  Launch the application:
    ```bash
    npm run dev
    ```
    *The application will open on http://localhost:5173*

---

## 📖 How to Use

### Importing Sample Data
To quickly populate the app with test data:
1.  Log in using the "Login" button at the top right.
2.  Use the credentials you created in Step 1.6.
3.  Navigate to the **Import** page.
4.  Select the `teachers.csv` file for the "CSV File" field.
5.  Select the `teachers.zip` file for the "Images Zip" field.
    *(These files are located in the `sample_data` folder)*
6.  Click **Upload**. The directory will popoulate automatically.

### Browsing & Filtering
- Use the **Search Bar** at the top to filter by subject.
- Click any letter on the **Filter Strip** (below the header) to see teachers whose last names start with that letter.

---

## 📞 Support & Contact

If you encounter any issues setting up the project or have questions about the codebase, please feel free to reach out.

**Developer**: Akhil Nasim  
**Email**: akhilnasim@example.com  
**Project Link**: [GitHub Repository URL]
