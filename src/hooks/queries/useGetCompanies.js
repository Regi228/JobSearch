import { useQuery } from '@tanstack/react-query';
import { getCompanies } from '../../services/API';

export const useGetCompanies = ({ count, page }) => {
  const { data, error, isLoading } = useQuery(
    ['companies', { count, page }],
    getCompanies,
    { keepPreviousData: true }
  );

  return { companies: data, error, isLoading };
}