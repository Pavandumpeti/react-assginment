🚀 React Developer Internship Assignment

This project is a single-page React application built as part of the React Developer Intern assignment.
It demonstrates core React concepts such as state management, component modularity, form handling, validation, timers, progress bars, and live search functionality.

📌 Features Implemented
✅ Task 1: Todo Application

Add new tasks with priority (Low, Medium, High)

Mark tasks as complete

Delete tasks

Filter tasks (All / Active / Completed)

Persist tasks using localStorage

✅ Task 2: Form Handling & Password Toggle

Form fields: Name, Email, ID, Password

Inline validation for required fields

Email format validation

Show/Hide password toggle

Display submitted data below the form

Clear form after successful submission

✅ Task 3: Dynamic Progress Bar

Multiple input fields (0–100)

Main progress bar reflects average of inputs

Sub progress bars for each input

Dynamic color change:

Red (< 40%)

Orange (40–70%)

Green (> 70%)

Smooth animation

Prevents invalid values (<0 and >100)

✅ Task 4: Advanced Countdown Timer

Configurable start time (default: 10 seconds)

Controls: Start, Pause, Resume, Reset

Displays time with milliseconds

Shows timer status: Running, Paused, Completed

Automatically stops at 0

Displays “Time’s up!” message

Prevents multiple timers from running simultaneously

✅ Task 5: Live Search with Highlighting

Search through a predefined list of names

Case-insensitive search

Highlight matching text

Highlight multiple occurrences

Display result count

Show "No matches found" message when applicable

🛠️ Tech Stack

Frontend: React (Vite)

Language: JavaScript (ES6+)

Styling: Custom CSS

State Management: useState, useEffect

Storage: LocalStorage API

Node Version: 18+

📂 Project Structure
src/
├── components/
│   ├── Todo/
│   │   └── TodoApp.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
├── App.jsx
├── main.jsx
├── index.css

⚙️ Steps to Run the Project Locally
1️⃣ Prerequisites

Node.js version 18.x or above

npm or yarn installed

2️⃣ Installation
npm install

3️⃣ Start the project
npm run dev


The application will run at:

http://localhost:5173

🧠 Assumptions Made

This is a frontend-only application (no backend).

Data persistence is handled using browser localStorage.

UI is kept simple and clean for clarity and usability.

Focus is on functionality and code structure rather than heavy UI frameworks.

⚖️ Limitations / Trade-offs

No database or authentication system included.

Styling is done using custom CSS (no Tailwind or Material UI).

Timer persistence across refresh is not fully implemented (can be extended).

Application is not optimized for production deployment.

📊 Code Quality Considerations

Modular and reusable components

Meaningful variable and function names

Clean and readable JSX

Logical separation of concerns

Inline validation and error handling

📸 Screenshots (Optional but Recommended)

You can add screenshots here to improve presentation:

/screenshots
- todo.png
- form.png
- progress.png
- timer.png
- search.png


And reference them in README:

![Todo App](screenshots/todo.png)

🙌 Conclusion

This project demonstrates my understanding of React fundamentals, component-based architecture, state management, and UI interaction handling.
It fulfills all requirements mentioned in the assignment and follows clean coding practices.