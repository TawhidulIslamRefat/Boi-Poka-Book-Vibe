import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoreDB } from "../../Utility/adToDB";
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
  const { Id } = useParams();
  const bookId = parseInt(Id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing,
  } = singleBook || {};

  const handleMarkAdRead = (Id)=>{
    MySwal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});
     addToStoreDB(Id);
  }
  return (
    <div className="flex items-center gap-12 mt-13 mb-35">
      <div className="flex-1 bg-[#1313130d] p-15 mx-auto rounded-xl">
        <img className="h-[700px] w-[75%] mx-auto" src={image} alt="" />
      </div>
      <div className="flex-1">
        <h1 className="text-4xl font-bold">{bookName}</h1>
        <p className="text-[#131313cc] font-medium text-[20px] border-b-2 border-gray-200 mt-4 pb-5">
          By : {author}
        </p>
        <p className="text-[#131313cc] font-medium text-[20px] border-b-2 border-gray-200 py-4">
          {category}
        </p>
        <p className="text-[#131313b3] text-[16px] font-medium my-6 leading-6">
          <span className=" text-black text-[18px] font-bold">Review : </span>
          {review}
        </p>
        <div className="flex gap-8  border-b-2 border-gray-200 pb-8">
          <p className="text-[16px] font-bold">Tag</p>
          <div className="space-x-7">
            {tags.map((tag, index) => (
              <button
                key={index}
                className="text-[#23BE0A] text-[16px] font-medium bg-[#23be0a0d] px-4 py[7px] rounded-2xl"
              >
               # {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-5 mt-6 mb-8">
            <p className="text-[18px] font-normal text-[#131313b3]">Number of Pages:     <span className="text-[18px] font-bold text-[#131313] ml-[65px]">{totalPages}</span> </p>
            <p className="text-[18px] font-normal text-[#131313b3]">Publisher:  <span className="text-[18px] font-bold text-[#131313] ml-[130px]">{publisher}</span> </p>
            <p className="text-[18px] font-normal text-[#131313b3]">Year of Publishing:  <span className="text-[18px] font-bold text-[#131313] ml-[62px]">{yearOfPublishing}</span> </p>
            <p className="text-[18px] font-normal text-[#131313b3]">Rating:  <span className="text-[18px] font-bold text-[#131313] ml-[155px]">{rating}</span> </p>
        </div>
        <div className="space-x-8">
            <button onClick={() => handleMarkAdRead(Id)}  className="py-[18px] px-7 text-[18px] font-semibold rounded-[8px] border-2 border-[#1313134d]" >Read</button>
            <button className="text-[18px] font-semibold bg-[#50B1C9] py-[18px] px-6 text-white rounded-[8px]">Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
