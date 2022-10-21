import { useQuery } from '@tanstack/react-query';
import { queryClient } from '../..';
import { getSavedJobs } from '../../services/API';

export const prefetchJobs = async ({userId, count, page}) => {
  await queryClient.prefetchQuery(getJobsKey({userId, count, page}), () => getSavedJobs(userId, count, page));
}
export const useGetJobs = ({ count, page, userId, enabled = true }) => {
  const { data, error, isLoading } = useQuery(
    getJobsKey({userId, count, page}),
    () => getSavedJobs(userId, count, page),
    { enabled }
  );

  return { savedJobs: data?.jobs, total: data?.total || 0, error, isLoading };
}

const getJobsKey = ({count, userId, page}) => {
  return ['savedJobs', {count, userId, page}];
}