import React, { useState, useEffect } from "react";

function PaginationUsingApi() {
  const [currentState, setCurrentState] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  let recordsPerPage = 10;
  let totalPages = Math.ceil(currentState.length / recordsPerPage);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setCurrentState(data))
      .catch((err) => console.log(err));
  }, []);

  function getRecords() {
    let firstIndex = (currentPage - 1) * recordsPerPage;
    let lastIndex = firstIndex + recordsPerPage;
    return currentState.slice(firstIndex, lastIndex);
  }

  let prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  let nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(next => next + 1);
    }
  };

  return (
    <>
      {getRecords().map((res) => (
        <p key={res.id}>{res.title}</p>
      ))}

      <button disabled={currentPage === 1} onClick={prevPage}>
        PrevPage
        </button>
      {currentPage} of {totalPages}
      <button disabled={currentPage === totalPages} onClick={nextPage}>
        NextPage
      </button>
    </>
  );
}

export default PaginationUsingApi;
