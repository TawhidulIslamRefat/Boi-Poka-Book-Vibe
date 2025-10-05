import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoreBook } from "../../Utility/adToDB";
import Book from "../Book/Book";
import ReadBook from "../../Components/ReadBook/ReadBook";
const ReadList = () => {
    const [readList,setReadList] = useState([]);
    const [sort,setSort] = useState();
    const data = useLoaderData();
    console.log(data);

    useEffect(() => {
        const storedBookData = getStoreBook();
        const convertedStoredBooks = storedBookData.map(Id => parseInt(Id));
        const myReadList = data.filter(book => convertedStoredBooks.includes(book.bookId));
        setReadList(myReadList);
    },[]);

    const handleSort = (type) => {
        setSort(type);
        if (type === "pages") {
            const sortedByPage = [...readList].sort((a,b) => a.totalPages - b.totalPages);
            setReadList(sortedByPage);
        }
        if (type === "rating") {
            const sortedByRating = [...readList].sort((a,b) => a.rating - b.rating);
            setReadList(sortedByRating);
            setReadList(sortedByRating);
        }
    }
  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold text-center bg-[#1313130d] p-8 rounded-xl my-7">
          Book
        </h1>
      </div>
      <div className="flex justify-center items-center my-20">
        <div className="dropdown text-white bg-[#23BE0A] px-4 py-2 rounded-xl ">
          <div tabIndex={0} role="button" className=" text-xl m-1">
            Sort By : {sort ? sort :""}
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 text-black rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li>
              <a onClick={() => handleSort("pages")}>Number of Pages</a>
            </li>
            <li>
              <a onClick={() => handleSort("rating")}>Rating</a>
            </li>
            <li>
              <a onClick={() => handleSort("year")}>Publisher year</a>
            </li>
          </ul>
        </div>
      </div>
      <div>
         <Tabs>
    <TabList>
      <Tab>Title 1</Tab>
      <Tab>Title 2</Tab>
    </TabList>

    <TabPanel>
      <h2>Any content  {readList.length}</h2>
      {
        readList.map((book) => <ReadBook key={book.bookId} book={book} ></ReadBook>)
      }
    </TabPanel>
    <TabPanel>
      <h2>Any content 2</h2>
    </TabPanel>
  </Tabs>
      </div>
    </div>
  );
};

export default ReadList;
