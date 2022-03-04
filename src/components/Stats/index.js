import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import TimeframeFilter from '../TimeframeFilter';
import { GoArrowDown, GoArrowUp } from 'react-icons/go';
// TODO: ASK: Filter through applications on front end or back end?
import { mockCandidateStats, mockCoordinatorStats } from '../../temp/mockStats';

const statFilterChoices = [
  'Today',
  'Last 7 Days',
  'Last 14 Days',
  'Last 30 Days',
  'Last 90 Days'
];

function renderDeviation(count, prevCount) {
  const deviationPercentage = Math.trunc((count - prevCount) / prevCount * 100);
  
  return (
    <div className='flex justify-evenly items-center w-30 h-14 bg-lightGray rounded-2xl'>
      { deviationPercentage > 0 ? 
        <GoArrowUp 
          className='w-10 h-10'
          color='green' /> : 
        <GoArrowDown 
          className='w-10 h-10'
          color='red' /> }
      <p className={'font-spaceGrotesk font-bold text-md mr-2 ' + (deviationPercentage > 0 ? 'text-darkGreen' : 'text-red-600')}>{Math.abs(deviationPercentage)}%</p>
    </div>
  )
}
export default function Stats({ headerStyles, userType }) {
  const [timeframe, setTimeframe] = useState(statFilterChoices[3]);
  const [stats, setStats] = useState(userType === 'candidate' ? {...mockCandidateStats} : {...mockCoordinatorStats});
  
  function handleFilterChange(choice) {
    setTimeframe(choice);
  }

  useEffect(() => {
    if (userType === 'candidate') {
      setStats({
        'Applications': { ...mockCandidateStats.Applications[timeframe] },
        'Invitations': { ...mockCandidateStats.Invitations[timeframe] },
        'Jobs Saved': { ...mockCandidateStats['Jobs Saved'][timeframe] },
        'Companies Saved': { ...mockCandidateStats['Companies Saved'][timeframe] },
      })
    } else {
      setStats({
        'New Companies': { ...mockCoordinatorStats['New Companies'][timeframe] },
        'New Users': { ...mockCoordinatorStats['New Users'][timeframe] },
        'Total Careers': { ...mockCoordinatorStats['Total Careers'][timeframe] },
        'Total New Careers': { ...mockCoordinatorStats['Total New Careers'][timeframe] },
        'Alert Subscriptions': { ...mockCoordinatorStats['Alert Subscriptions'][timeframe] },
      })
    }
  }, [timeframe])

  return (
    <div className='mb-30'>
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
        })}
      </div>
    </div>
  )
}

Stats.defaultProps = {
  userType: 'candidate',
}

Stats.propTypes = {
  headerStyles: PropTypes.string.isRequired,
  userType: PropTypes.string.isRequired,
}