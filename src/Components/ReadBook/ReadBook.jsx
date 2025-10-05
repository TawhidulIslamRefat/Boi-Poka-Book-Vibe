import React from "react";

const ReadBook = ({ book }) => {
  const { bookName, image,totalPages,rating } = book;
  return (
    <div className="card card-side bg-base-100 shadow-sm mt-10">
      <figure className="h-[400px] w-[300px]">
        <img src={image} alt="Movie" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{bookName}</h2>
        <p>{totalPages}</p>
        <p>{rating}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary">Watch</button>
        </div>
      </div>
    </div>
  );
};

export default ReadBook;
