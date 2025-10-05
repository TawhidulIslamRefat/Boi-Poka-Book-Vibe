const getStoreBook = () =>{

    const storeBookSTR = localStorage.getItem("readList");
    if(storeBookSTR){
       const storeBookData = JSON.parse(storeBookSTR);
       return storeBookData;
    }else{
        return [];
    }
}

const addToStoreDB = (Id) => {
 const storedBookData = getStoreBook();
 if (storedBookData.includes(Id)) {
    alert("This is all ready exist")
 } else {
    storedBookData.push(Id);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("readList",data)
    console.log(storedBookData);
 }
}

export {addToStoreDB,getStoreBook};