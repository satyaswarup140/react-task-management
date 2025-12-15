# React Task Management

A simple **role-based task management application** built with React that demonstrates user authentication, task creation & assignment, and data persistence using **localStorage**.

This project features:

- **Admin role**: Create tasks and assign them to users.
- **User role**: View assigned tasks and mark them as completed.
- **localStorage persistence**: No backend server required.
- **Interactive UI**: Clean and modern form design.
- (Future) Drag & Drop support for task assignment.

---

## 🔗 GitHub Repository

Check out the source code here 👉  
https://github.com/satyaswarup140/react-task-management

---

## 🚀 Features

| Feature | Admin | User |
|---------|:-----:|:----:|
| Login | ✅ | ✅ |
| Create Task | ✅ | ❌ |
| Assign Task | ✅ | ❌ |
| View Tasks | ✅ | ✅ (only own tasks) |
| Complete Task | ❌ | ✅ |
| localStorage Persistence | ✅ | ✅ |
| Drag & Drop Task Assignment | (Planned) | ❌ |

---

## 🧪 Default Login Credentials

To quickly try the app, use these accounts:

| Role | Username | Password |
|------|----------|----------|
| Admin | `admin` | `admin123` |
| User | `user1` | `user123` |

---

## 📦 Tech Stack

- React (v18+)
- React Context
- localStorage API
- JavaScript (ES6+)
- CSS for styling

---

## 🛠 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/satyaswarup140/react-task-management.git
   cd react-task-management

2. Install dependencies 
   npm install

3. Start development server 
   npm start

4. Visit the app in your browser: 
   http://localhost:3000
   
📁 Project Structure 
react-task-management/
│
├─ public/
│   └─ index.html
│
├─ src/
│   ├─ components/
│   │   ├─ LoginForm.js
│   │   ├─ TaskForm.js
│   │   ├─ TaskList.js
│   │   └─ UserList.js
│   │
│   ├─ contexts/
│   │   └─ AuthContext.js
│   │
│   ├─ utils/
│   │   └─ storage.js
│   │
│   ├─ App.js
│   ├─ index.js
│   └─ App.css
│
├─ .gitignore
├─ package.json
└─ README.md

💡 How It Works

Authentication
. Users and their roles are stored in localStorage during first load.
. Login credentials are validated against the saved users.
. User role is managed through React Context.

Tasks
. Tasks are stored in localStorage.
. Admins can create tasks and assign them to users.
. Users see only their tasks and can mark them as completed.

Persistence
. All changes (users, tasks, completed status) persist between page reloads using localStorage.

🎨 UI / Styles

The app uses simple and clean CSS for layout and styling.
Key UI details include:
. Centered login card with gradient background
. Task cards with status indicators
. Button hover effects

⚙ Future Enhancements
. Add drag-and-drop task assignment
. Improve task filtering UI
. Add user signup
. Add real backend API 
