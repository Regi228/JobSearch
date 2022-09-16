import { useQuery } from '@tanstack/react-query';
import { getCompaniesFull } from '../../services/API';

export const useGetCompanies = ({ count, page, filterKey, filterValue }) => {
  const { data, error, isLoading } = useQuery(
    ['companies', { count, page, filterKey, filterValue }],
    () => getCompaniesFull(filterValue, filterKey, count, page),
  );

  return { companies: data?.companies, total: data?.total || 0, error, isLoading };
}