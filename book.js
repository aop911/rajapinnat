const bookArray = require("./bookArray.js");

const book = {
    bookArray: bookArray,

    getAllBooks() {
        console.log("All books:");
        console.log(this.bookArray);
    },
    getOneBook(x) {
        console.log("One book:");
        console.log(this.bookArray[x]);
    },
    addBook(id_book, name, author, isbn) {
        console.log("Adding a new book:");
        this.bookArray.push({id_book, name, author, isbn});

    }
};

book.getAllBooks();

book.getOneBook(1);

book.addBook(4, "crime and punishment", "Fyodor Dostoevsky", "6677889900");

book.getAllBooks();