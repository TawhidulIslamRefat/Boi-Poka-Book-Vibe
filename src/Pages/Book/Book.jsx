import React, {} from "react";
import star from '../../assets/Frame.png'
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  // const data = use(booksPromise);
  // console.log(data);
  const {bookName,bookId,author,image,category,rating,tags} = singleBook;
  return (
   <Link to={`/bookDetails/${bookId}`}>
    <div>
      <div className="card border-2 border-gray-200">
        <figure className="bg-[#F3F3F3] py-10 m-8 rounded-[8px]">
          <img className="w-[250px] h-[300px] "
            src={image}
            alt="Book"
          />
        </figure>
        <div className="mx-9">
          <div className="space-x-5 mb-4">
            {
              tags.map((tag,index) => <button key={index} className="text-[#23BE0A] text-[16px] font-medium bg-[#23be0a0d] px-4 py[7px] rounded-2xl">{tag}</button>)
            }
          </div>
          <div className="border-b-2 border-dashed border-gray-300">
            <h2 className="text-2xl font-bold">
            {bookName}
          </h2>
          <p className="text-[16px] font-medium text-[#131313cc] my-4">
            By : {author}
          </p>
          </div>
          <div className="card-actions justify-between my-5 ">
            <div className="text-[16px] font-medium text-[#131313cc]">{category}</div>
            <div className="flex justify-center items-center gap-0.5">
              <p className="text-[16px] font-medium text-[#131313cc]">{rating}</p>
              <img className="h-5" src={star} alt="star" />
               </div>
          </div>
        </div>
      </div>
    </div>
   </Link>
  );
};

export default Book;
