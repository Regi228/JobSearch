import { useState } from 'react';

export const usePagination = ({ total, itemsPerPage }) => {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(total / itemsPerPage);

  const startCount = (page - 1) * itemsPerPage + 1;
  const baseEndCount = startCount + itemsPerPage - 1;
  const endCount = endCount > total ? total : baseEndCount;
 
  const nextPage = () => setPage(prevPage => prevPage + 1);
  const prevPage = () => setPage(prevPage => prevPage - 1);

  return {
    page,
    setPage,
    totalPages,
    nextPage,
    prevPage,
  };
}