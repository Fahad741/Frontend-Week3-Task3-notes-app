# 📝 Notes App

A simple and responsive Notes App built with **HTML, CSS, and JavaScript**.

Users can create, edit, delete, and search notes. Notes are stored in the browser's **localStorage**, so they remain available even after refreshing the page.

## 🚀 Features

* Create new notes
* Edit existing notes
* Delete notes
* Search notes by title or content
* Form validation for empty title/content
* Inline error messages
* Last edited timestamp
* Persistent data using localStorage
* Responsive design

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript
* DOM Manipulation
* LocalStorage
* JSON
* Array methods

## 💾 LocalStorage Approach

I stored all notes as an array of objects in localStorage. Each note contains a unique ID, title, content, and a last edited timestamp, which makes it easy to create, update, delete, and search individual notes. Before saving, I converted the array into a JSON string using JSON.stringify(), and after loading, I converted it back into JavaScript data using JSON.parse(). This structure keeps the stored data organized and allows the notes to persist even after refreshing the page.

## 📸 Demo

The project demonstrates creating, editing, deleting, searching, and persisting notes after a page refresh.

## 👨‍💻 Author

Fahad
