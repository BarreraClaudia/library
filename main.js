const myLibrary = [];
const libraryContainer = document.querySelector('.library');

class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = false;
    this.id = crypto.randomUUID();
  }

  toggleReadStatus() {
    this.read = !this.read;
  }

  addBookToLibrary(book) {
    myLibrary.push(book);
  }

  createBookElement(el, content) {
    const element = document.createElement(el);
    element.textContent = content;
    return element;
  }

  createBookCard() {
    libraryContainer.textContent = ''; // reset library to avoid duplicates

    myLibrary.forEach((book) => {
      const bookCard = document.createElement('div');
      bookCard.setAttribute('class', 'card');

      bookCard.appendChild(
        this.createBookElement('h3', `Title: ${book.title}`)
      );
      bookCard.appendChild(
        this.createBookElement('h4', `Author: ${book.author}`)
      );
      bookCard.appendChild(
        this.createBookElement('h4', `Pages: ${book.pages}`)
      );

      const buttonContainer = document.createElement('div');
      buttonContainer.setAttribute('class', 'button-container');

      buttonContainer
        .appendChild(
          this.createBookElement('button', book.read ? 'Read' : 'Unread')
        )
        .setAttribute(
          'class',
          book.read ? 'read-btn toggle-read-btn' : 'toggle-read-btn'
        );
      buttonContainer
        .appendChild(this.createBookElement('button', 'Delete'))
        .setAttribute('class', 'delete-btn');

      bookCard.appendChild(buttonContainer);
      libraryContainer.appendChild(bookCard);

      // Mark as Read or Unread
      bookCard
        .querySelector('.toggle-read-btn')
        .addEventListener('click', (e) => {
          book.toggleReadStatus();
          e.target.textContent = book.read ? 'Read' : 'Unread';
          e.target.classList.toggle('read-btn'); // add this class to style 'read' button
        });

      // Delete book
      bookCard.querySelector('.delete-btn').addEventListener('click', () => {
        const index = myLibrary.findIndex((b) => b.id === book.id);
        myLibrary.splice(index, 1);
        displayBooks(); // refresh display
      });
    });
  }
}

// Form

const dialog = document.querySelector('dialog');
const addBookBtn = document.querySelector('.add-book-btn');
const cancelBtn = document.querySelector('.cancel-btn');
const submitBookBtn = document.querySelector('.submit-btn');

addBookBtn.addEventListener('click', (e) => {
  dialog.showModal();
});

cancelBtn.addEventListener('click', (e) => {
  dialog.close();
});

let titleInput = document.querySelector('#book-title');
let authorInput = document.querySelector('#book-author');
let pagesInput = document.querySelector('#book-pages');

let titleError = document.querySelector('.title-error');
let authorError = document.querySelector('.author-error');
let pagesError = document.querySelector('.pages-error');

submitBookBtn.addEventListener('click', (e) => {
  e.preventDefault();

  if (
    !titleInput.validity.valid ||
    !authorInput.validity.valid ||
    !pagesInput.validity.valid
  ) {
    showError();
  } else {
    let title = document.querySelector('#book-title').value;
    let author = document.querySelector('#book-author').value;
    let pages = document.querySelector('#book-pages').value;

    const newBook = new Book(title, author, pages);
    newBook.addBookToLibrary(newBook);
    displayBooks();

    dialog.close();
    document.querySelector('#add-book-form').reset(); // clear form inputs
  }
});

// Validation

function showError() {
  if (titleInput.validity.valueMissing) {
    titleError.textContent = 'You need to enter a title.';
  }

  if (authorInput.validity.valueMissing) {
    authorError.textContent = 'You need to enter an author.';
  }

  if (pagesInput.validity.valueMissing) {
    pagesError.textContent = 'You need to enter number of pages.';
  }
}

titleInput.addEventListener('input', (e) => {
  if (titleInput.validity.valid) {
    titleError.textContent = '';
  } else {
    showError();
  }
});

authorInput.addEventListener('input', (e) => {
  if (authorInput.validity.valid) {
    authorError.textContent = '';
  } else {
    showError();
  }
});

pagesInput.addEventListener('input', (e) => {
  if (pagesInput.validity.valid) {
    pagesError.textContent = '';
  } else {
    showError();
  }
});

function displayBooks() {
  if (myLibrary.length === 0) {
    libraryContainer.textContent = ''; // need this for when you delete all books
    const emptyLibraryEl = document.createElement('h2');
    emptyLibraryEl.textContent = 'Your library is empty! Click "Add Book"';
    libraryContainer.appendChild(emptyLibraryEl);
  } else {
    myLibrary.forEach((book) => book.createBookCard());
  }
}

displayBooks();
