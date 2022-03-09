import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import TimeframeFilter from '../TimeframeFilter';
import { GoArrowDown, GoArrowUp } from 'react-icons/go';
// TODO: ASK: Filter through applications on front end or back end?
import mockStats from '../../temp/mockStats';

const statFilterChoices = [
  'Today',
  'Last 7 Days',
  'Last 14 Days',
  'Last 30 Days',
  'Last 90 Days'
];

const defaultState = { ...mockStats };

function renderDeviation(count, prevCount) {
  const deviationPercentage = Math.trunc((count - prevCount) / prevCount * 100);

  function renderStyledDeviation(deviationPercentage) {
    const textStyles = 'font-spaceGrotesk font-bold text-md mr-2 ';
    if ( deviationPercentage > 0 ) {
      return (<>
        <GoArrowUp 
          className='w-10 h-10'
          color='green' />
        <p className={textStyles + 'text-darkGreen'}>{Math.abs(deviationPercentage)}%</p>
      </>)
    } else {
      return (<>
        <GoArrowDown 
          className='w-10 h-10'
          color='red' />
        <p className={textStyles + 'text-red-600'}>{Math.abs(deviationPercentage)}%</p>
      </>)
    }
  }
  
  return (
    <div className='flex justify-evenly items-center w-30 h-14 bg-lightGray rounded-2xl'>
      { renderStyledDeviation(deviationPercentage) }
    </div>
  )
}

function StatCard({ stat, value }) {
  return (
    <div 
      key={stat} 
      className='flex flex-col justify-between h-64 w-70 mr-5 shadow-resultCardShadow rounded-2xl pl-4 pb-4 pt-8'
    >
      <div className='font-spaceGrotesk font-bold ml-4'>
        <p className='text-sm'>{stat}</p>
        <h4 className='text-h4'>{value.count}</h4>
      </div>
      { renderDeviation(value.count, value.prevCount) }
    </div>
  )
}

StatCard.propTypes = {
  stat: PropTypes.string.isRequired,
  value: PropTypes.shape({
    count: PropTypes.number.isRequired,
    prevCount: PropTypes.number.isRequired
  }).isRequired
}
export default function Stats({ headerStyles }) {
  const [timeframe, setTimeframe] = useState(statFilterChoices[3]);
  const [stats, setStats] = useState(defaultState);

  function handleFilterChange(choice) {
    setTimeframe(choice);
  }

  useEffect(() => {
    const filteredStats = {
      'Applications': { ...defaultState.Applications[timeframe] },
      'Invitations': { ...defaultState.Invitations[timeframe] },
      'Jobs Saved': { ...defaultState['Jobs Saved'][timeframe] },
      'Companies Saved': { ...defaultState['Companies Saved'][timeframe] },
    }
    setStats(filteredStats)
  }, [timeframe])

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
      <div className='flex'>
        {Object.entries(stats).map(([stat, value]) => {
          return <StatCard 
            stat={stat} 
            value={value} 
            key={stat} />;
        })}
      </div>
    </div>
  )
}

Stats.propTypes = {
  headerStyles: PropTypes.string.isRequired
}