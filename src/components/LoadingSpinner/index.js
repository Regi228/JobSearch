import { TailSpin as LoaderSpinner } from 'react-loader-spinner';
import PropTypes from 'prop-types';

export default function LoadingSpinner({ height = '100', width = '100' }) {
  return (
    <div className='flex justify-center items-center w-full h-full'>
      <LoaderSpinner
        height={height}
        width={width}
        color='#216BB2'
        ariaLabel='loading'
      />
    </div>
  )
}

LoadingSpinner.propTypes = {
  height: PropTypes.string,
  width: PropTypes.string,
}