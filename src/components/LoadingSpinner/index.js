import { TailSpin as LoaderSpinner } from 'react-loader-spinner';

export default function LoadingSpinner() {
  return (
    <div className='flex justify-center items-center w-full h-full'>
      <LoaderSpinner
        height="100"
        width="100"
        color='#216BB2'
        ariaLabel='loading'
      />
    </div>
  )
}