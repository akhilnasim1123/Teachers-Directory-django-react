# 🎓 Teacher Directory

[![Django](https://img.shields.io/badge/Backend-Django-092E20?style=for-the-badge&logo=django)](https://www.djangoproject.com/)
[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styles-Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

A full-stack web application designed to manage a directory of teachers efficiently. It features a robust Django backend and a dynamic React frontend, creating a seamless experience for viewing, searching, and managing teacher profiles.

---

## ✨ Features

- **📖 Digital Directory**: Browse through a paginated list of teachers with infinite scroll capabilities.
- **🔍 Smart Filtering**:  Quickly find teachers by the first letter of their last name or search by subjects taught.
- **👤 Detailed Profiles**: View comprehensive details for each teacher, including their profile picture and subjects.
- **✏️ Management Tools**: Authorized users can add new teachers and edit existing profiles.
- **📂 Bulk Import**:  Effortlessly onboard data by importing teachers via CSV and ZIP files (for images).
- **🛡️ Data Integrity**: Validates unique emails and limits teachers to a maximum of 5 subjects.

---

## 🛠️ Tech Stack

### Backend
- **Framework**: Django & Django REST Framework (DRF)
- **Database**: SQLite (Development)
- **Utilities**: Pandas (Data Processing), Pillow (Image Handling)

### Frontend
- **Framework**: React.js (switched to Vite for speed)
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router DOM

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
Ensure you have the following installed:
- **Python** (3.8 or higher)
- **Node.js** (14 or higher) & **npm**

### 1. Backend Setup

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <repository_url>
    cd nuox
    ```

2.  **Navigate to the backend folder**:
    ```bash
    cd backend
    ```

3.  **Create and activate a virtual environment**:
    - **Linux/macOS**:
        ```bash
        python3 -m venv venv
        source venv/bin/activate
        ```
    - **Windows**:
        ```bash
        python -m venv venv
        .\venv\Scripts\activate
        ```

4.  **Install dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

5.  **Run database migrations**:
    ```bash
    python manage.py migrate
    ```

6.  **Create a superuser** (Required for accessing the Import feature):
    ```bash
    python manage.py createsuperuser
    ```
    *Follow the prompts to set a username, email, and password.*

7.  **Start the server**:
    ```bash
    python manage.py runserver
    ```
    The backend will start at `http://localhost:8000`.

### 2. Frontend Setup

1.  **Open a new terminal** and navigate to the frontend folder:
    ```bash
    cd ../frontend
    ```

2.  **Install Node dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run dev
    ```
    The frontend will start at `http://localhost:5173`.

---

## 📖 Usage Guide

1.  **Access the App**: Open your browser and go to `http://localhost:5173`.
2.  **Login**: Click the "Login" button to access administrative features using the superuser credentials you created.
3.  **Import Data**: 
    - Log in as a superuser.
    - Navigate to the Import page.
    - Upload the `teachers.csv` and `teachers.zip` files located in the `sample_data/` directory to populate the database.
4.  **Manage Teachers**: Use the "Add Teacher" button to manually create profiles, or click on a teacher card to edit their details.

---

## 🔌 API Endpoints

The backend provides a RESTful API. Key endpoints include:

- `GET /api/teachers/` - Retrieve a list of teachers (supports pagination & filtering).
- `POST /api/teachers/` - Create a new teacher profile.
- `GET /api/teachers/<id>/` - Retrieve details of a specific teacher.
- `PUT /api/teachers/<id>/` - Update a specific teacher's profile.
- `DELETE /api/teachers/<id>/` - Remove a teacher profile.
- `POST /api/import/` - Bulk import teachers (Auth required).

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
