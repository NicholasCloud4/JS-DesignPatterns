// Third party library, do not change as any update will overwrite this
export class GoogleBooksService {
    fetchBook(bookId) {
        return {
            id: bookId,
            volumeInfo: {
                title: "The Pragmatic Programmer",
                authors: ["Andy Hunt", "Dave Thomas"],
                publishedDate: "1999-10-20"
            }
        };
    }
}

export default GoogleBooksService;
