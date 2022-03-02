import { useState } from 'react';
import PropTypes from 'prop-types';
import TimeframeFilter from '../TimeframeFilter';

const statFilterChoices = [
  'Today',
  'Last 7 Days',
  'Last 14 Days',
  'Last 30 Days',
  'Last 90 Days'
];

export default function Stats({ headerStyles }) {
  const [timeframe, setTimeframe] = useState(statFilterChoices[3]);

  function handleFilterChange(choice) {
    setTimeframe(choice);
  }

  return (
    <div>
      <div className='flex items-center mb-12'>
        <h2 className={headerStyles}>Stats</h2>
        <div 
          id='dropdown-container'
          className='relative'
        >
          <TimeframeFilter 
            choices={statFilterChoices}
            timeframe={timeframe}
            handleFilterChange={handleFilterChange}
          />
        </div>
      </div>

    </div>
  )
}

Stats.propTypes = {
  headerStyles: PropTypes.string.isRequired
}