import React, { Suspense } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
    // const [allBooks,setAllBooks] = useState([]);

   /*  useEffect(()=>{
        fetch("https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json")
        .then(res => res.json())
        .then(data => {
            setAllBooks(data);
        })
    },[]) */
    // const booksPromise = fetch('https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json').then(res => res.json());
    return (
        <div>
            <h1 className='text-5xl font-bold text-center'>Books</h1>
            <Suspense fallback={<progress className="progress w-56"></progress>}>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-10 mt-9 mb-30'>
                 {
                data.map((singleBook) => <Book key={singleBook.bookId} singleBook={singleBook}></Book>)
             }
            </div>
            </Suspense>
        </div>
    );
};

export default Books;