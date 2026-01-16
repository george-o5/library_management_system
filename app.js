"use strict";
// Book class
class Book {
    constructor(title, author, genre, type, details, available = true) {
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.type = type;
        this.details = details;
        this.available = available;
    }
    // Getters
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getGenre() {
        return this.genre;
    }
    getType() {
        return this.type;
    }
    getDetails() {
        return this.details;
    }
    isAvailable() {
        return this.available;
    }
    // Setters
    setTitle(title) {
        this.title = title;
    }
    setAuthor(author) {
        this.author = author;
    }
    setGenre(genre) {
        this.genre = genre;
    }
    setType(type) {
        this.type = type;
    }
    setDetails(details) {
        this.details = details;
    }
    setAvailability(available) {
        this.available = available;
    }
    // Borrowable interface implementation
    borrow() {
        if (this.available) {
            this.available = false;
            return true;
        }
        return false;
    }
    returnBook() {
        if (!this.available) {
            this.available = true;
            return true;
        }
        return false;
    }
}
// Global array to store books
let books = [];
// Function to save books to localStorage
function saveBooks() {
    try {
        localStorage.setItem("bookLibrary", JSON.stringify(books));
        console.log("Books saved to localStorage:", books.length, "books");
    }
    catch (error) {
        console.error("Error saving to localStorage:", error);
    }
}
// Function to load books from localStorage
function loadBooks() {
    try {
        const savedBooks = localStorage.getItem("bookLibrary");
        if (savedBooks) {
            const parsedBooks = JSON.parse(savedBooks);
            books = parsedBooks.map((book) => {
                return new Book(book.title, book.author, book.genre, book.type, book.details, book.available);
            });
            console.log("Books loaded from localStorage:", books.length, "books");
        }
        else {
            // Add sample books if no books are found
            addSampleBooks();
        }
    }
    catch (error) {
        console.error("Error loading from localStorage:", error);
        // Add sample books if there's an error
        addSampleBooks();
    }
}
// Add sample books
function addSampleBooks() {
    books = [
        new Book("The Great Gatsby", "F. Scott Fitzgerald", "Fiction", "Physical", "180 pages"),
        new Book("Clean Code", "Robert C. Martin", "Technology", "Digital", "15.2 MB"),
        new Book("To Kill a Mockingbird", "Harper Lee", "Fiction", "Physical", "324 pages")
    ];
    // Mark second book as borrowed for demo
    books[1].borrow();
    // Save the sample books to localStorage
    saveBooks();
    console.log("Added sample books");
}
// Form validation
function validateBookForm(formData) {
    var _a, _b;
    const errors = [];
    // Title validation
    const title = (_a = formData.get("title")) === null || _a === void 0 ? void 0 : _a.trim();
    if (!title || title.length < 2) {
        errors.push("Title must be at least 2 characters");
    }
    // Author validation
    const author = (_b = formData.get("author")) === null || _b === void 0 ? void 0 : _b.trim();
    if (!author || author.length < 2) {
        errors.push("Author must be at least 2 characters");
    }
    // Genre validation
    if (!formData.get("genre")) {
        errors.push("Please select a genre");
    }
    // Book type validation
    const bookType = formData.get("bookType");
    if (!bookType) {
        errors.push("Please select book type");
    }
    // Conditional field validation
    if (bookType === "Physical") {
        const pageCount = formData.get("pageCount");
        if (!pageCount || Number(pageCount) < 1) {
            errors.push("Page count must be at least 1");
        }
    }
    else if (bookType === "Digital") {
        const fileSize = formData.get("fileSize");
        if (!fileSize || Number(fileSize) <= 0) {
            errors.push("File size must be greater than 0");
        }
    }
    // Check for duplicates
    if (title && author) {
        const isDuplicate = books.some((book) => book.getTitle().toLowerCase() === title.toLowerCase() &&
            book.getAuthor().toLowerCase() === author.toLowerCase());
        if (isDuplicate) {
            errors.push("This book already exists in the library");
        }
    }
    return {
        isValid: errors.length === 0,
        errors
    };
}
// Form submission handler
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent the form from submitting
    const form = event.target;
    const formData = new FormData(form);
    // Validate form
    const validation = validateBookForm(formData);
    if (!validation.isValid) {
        alert(validation.errors.join("\n"));
        return;
    }
    // Get values from the form
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const genre = document.getElementById("genre").value;
    // Get the selected radio button value
    const physicalRadio = document.getElementById("physical");
    const type = physicalRadio.checked ? "Physical" : "Digital";
    // Get the appropriate details based on book type
    let details;
    if (type === "Physical") {
        details =
            document.getElementById("pageCount").value +
                " pages";
    }
    else {
        details =
            document.getElementById("fileSize").value + " MB";
    }
    // Create a new Book object
    const newBook = new Book(title, author, genre, type, details);
    // Add the book to the array
    books.push(newBook);
    // Save books to localStorage
    saveBooks();
    // Render the books in the table
    renderBooks();
    // Clear the form
    form.reset();
    // Reset conditional fields
    toggleConditionalFields();
    // Show success message
    alert(`"${title}" by ${author} has been added to your library!`);
}
// Borrow book function
function borrowBook(index) {
    if (index >= 0 && index < books.length) {
        books[index].borrow();
        saveBooks();
        renderBooks();
        alert(`You have borrowed "${books[index].getTitle()}"`);
    }
}
// Return book function
function returnBook(index) {
    if (index >= 0 && index < books.length) {
        books[index].returnBook();
        saveBooks();
        renderBooks();
        alert(`You have returned "${books[index].getTitle()}"`);
    }
}
// Show book details
function showBookDetails(index) {
    if (index >= 0 && index < books.length) {
        const book = books[index];
        alert(`Book Details:\n\nTitle: ${book.getTitle()}\nAuthor: ${book.getAuthor()}\nGenre: ${book.getGenre()}\nType: ${book.getType()}\nDetails: ${book.getDetails()}\nStatus: ${book.isAvailable() ? "Available" : "Borrowed"}`);
    }
}
// Toggle conditional fields based on book type selection
function toggleConditionalFields() {
    const physicalRadio = document.getElementById("physical");
    if (!physicalRadio)
        return;
    const physicalChecked = physicalRadio.checked;
    const pageCountField = document.getElementById("pageCountField");
    const fileSizeField = document.getElementById("fileSizeField");
    if (pageCountField)
        pageCountField.style.display = physicalChecked ? "block" : "none";
    if (fileSizeField)
        fileSizeField.style.display = physicalChecked ? "none" : "block";
}
// Render books in table
function renderBooks() {
    const tableBody = document.getElementById("bookTableBody");
    if (!tableBody)
        return;
    if (books.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 2rem;">No books found</td></tr>`;
    }
    else {
        tableBody.innerHTML = books
            .map((book, index) => `
            <tr>
                <td><strong>${book.getTitle()}</strong></td>
                <td>${book.getAuthor()}</td>
                <td><span class="badge badge-secondary">${book.getGenre()}</span></td>
                <td><span class="badge ${book.getType() === "Physical" ? "badge-primary" : "badge-info"}">${book.getType()}</span></td>
                <td><small style="color: var(--text-secondary);">${book.getDetails()}</small></td>
                <td><span class="badge ${book.isAvailable() ? "badge-success" : "badge-danger"}">${book.isAvailable() ? "Available" : "Borrowed"}</span></td>
                <td>
                    <button class="action-btn ${book.isAvailable() ? "btn-warning" : "btn-success"}" 
                            onclick="${book.isAvailable()
            ? `borrowBook(${index})`
            : `returnBook(${index})`}">
                        ${book.isAvailable() ? "Borrow" : "Return"}
                    </button>
                    <button class="action-btn btn-outline" onclick="showBookDetails(${index})">
                        Details
                    </button>
                </td>
            </tr>
        `)
            .join("");
    }
}
// Debug function to check localStorage
function debugStorage() {
    try {
        const saved = localStorage.getItem("bookLibrary");
        console.log("Saved books in localStorage:", saved ? JSON.parse(saved) : "No data found");
        console.log("Current books array:", books);
    }
    catch (error) {
        console.error("Error accessing localStorage:", error);
    }
}
// Test localStorage availability
function isLocalStorageAvailable() {
    try {
        const test = "test";
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    }
    catch (e) {
        return false;
    }
}
// Initialize the app when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Check if localStorage is available
    if (!isLocalStorageAvailable()) {
        alert("Warning: localStorage is not available. Your books will not be saved between sessions.");
        console.warn("localStorage is not available");
    }
    // Load books from localStorage
    loadBooks();
    // Add event listeners
    const bookForm = document.getElementById("bookForm");
    if (bookForm) {
        bookForm.addEventListener("submit", handleFormSubmit);
    }
    const physicalRadio = document.getElementById("physical");
    if (physicalRadio) {
        physicalRadio.addEventListener("change", toggleConditionalFields);
    }
    const digitalRadio = document.getElementById("digital");
    if (digitalRadio) {
        digitalRadio.addEventListener("change", toggleConditionalFields);
    }
    // Initialize conditional fields
    toggleConditionalFields();
    // Render books on page load
    renderBooks();
    console.log("Library app initialized");
});
// Make functions available globally
window.debugStorage = debugStorage;
window.borrowBook = borrowBook;
window.returnBook = returnBook;
window.showBookDetails = showBookDetails;
