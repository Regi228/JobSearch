import { useQuery } from '@tanstack/react-query';
import { queryClient } from '../..';
import { getJobsFull } from '../../services/API';

export const prefetchJobs = async ({filtersArr, count, operator, page}) => {
  await queryClient.prefetchQuery(getJobsKey({filtersArr, count, operator, page}), () => getJobsFull(filtersArr, count, operator, page));
}

export const useGetJobs = ({ count, page, filters, operator, enabled = true }) => {
  const { data, error, isLoading } = useQuery(
    getJobsKey({filters, count, operator, page}),
    () => getJobsFull(filters, count, operator, page),
    { enabled }``
  );

  return { jobs: data?.jobs, total: data?.total || 0, error, isLoading };
}

const getJobsKey = ({filters, count, operator, page}) => {
  return ['jobs', {filters, count, operator, page}];
}