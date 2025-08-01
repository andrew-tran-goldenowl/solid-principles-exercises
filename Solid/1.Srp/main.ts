/**
 * *****************************************
 * 📝 UNCOMMENT THE CODE BELOW AND BEGIN YOUR SOLUTION:
 * *****************************************
*
* The following lines are currently commented out.
* Uncomment them to start implementing your solution.
* Happy coding! 🚀
*/

import { Book } from "./book";
import { BookSearch } from './book-search';
import { Library } from './library';


let lib: Library;
let bookSearch: BookSearch;
lib = new Library();

let book1: Book;
book1 = new Book('Clean Code', 'Edric Cao', 2023);

let book2: Book;
book2 = new Book('Design Pattern', 'Edric Cao', 2022);

lib.addBook(book1);
lib.addBook(book2);
console.log(lib.getListBooks()); 
console.log(lib.getTotalNumberOfBooks()); 

bookSearch = new BookSearch(lib.getListBooks());

console.log(bookSearch.getBookByTitle('Clean Code'));
