import GoogleBooksService from "./google-service.js";

class CustomBookService {
    fetchBook(bookId) {
        return {
            id: bookId,
            title: "Clean Code",
            author: "Robert C. Martin",
            year: "2008"
        };
    }
}
function showBookTitle(book) {
    // console.log(book.title || book.volumeInfo.title);
    console.log(book.title);
}


class GoogleBooksAdapter {
    constructor(googleBooks) {
        this.id = googleBooks.id;
        this.title = googleBooks.volumeInfo.title
        this.authors = googleBooks.volumeInfo.authors ? googleBooks.volumeInfo.authors.join(", ") : 'Undefined';
        this.year = googleBooks.volumeInfo.year ? googleBooks.volumeInfo.publishedDate.split("-")[0] : null;
    }
}


const bookService = new CustomBookService();
const book = bookService.fetchBook("123");
console.log(book);


// Task: we need to add support for Google Book service API

const googleBooksService = new GoogleBooksService();
const googleBookRaw = googleBooksService.fetchBook("zyTCAlFPjgYC");
const googleBook = new GoogleBooksAdapter(googleBookRaw);
console.log(googleBook);



// we use this object in the frontend
showBookTitle(book);
showBookTitle(googleBook); // title is not on the same place for google books














