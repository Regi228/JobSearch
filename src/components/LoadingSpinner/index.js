import { TailSpin as LoaderSpinner } from 'react-loader-spinner';
import PropTypes from 'prop-types';

export default function LoadingSpinner({ height = '100', width = '100', color = '#216BB2' }) {
  return (
    <div className='flex justify-center items-center w-full h-full'>
      <LoaderSpinner
        height={height}
        width={width}
        color={color}
        ariaLabel='loading'
      />
    </div>
  )
}

LoadingSpinner.propTypes = {
  height: PropTypes.string,
  width: PropTypes.string,
  color: PropTypes.string,
}