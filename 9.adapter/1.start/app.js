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
    console.log(book.title);
}



const bookService = new CustomBookService();
const book = bookService.fetchBook("123");
console.log(book);


// Task: we need to add support for Google Book service API

const googleBooksService = new GoogleBooksService();
const googleBook = googleBooksService.fetchBook("zyTCAlFPjgYC");
console.log(googleBook);



// we use this object in the frontend
showBookTitle(book);
showBookTitle(googleBook); // title is not on the same place for google books
