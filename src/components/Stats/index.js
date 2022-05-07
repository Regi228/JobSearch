import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import TimeframeFilter from '../TimeframeFilter';
import { BsArrowUpSquare, BsArrowDownSquare } from 'react-icons/bs';
import { mockCandidateStats, mockCoordinatorStats } from '../../temp/mockStats';

const statFilterChoices = [
  'Today',
  'Last 7 Days',
  'Last 14 Days',
  'Last 30 Days',
  'Last 90 Days'
];

export default function Stats({ headerStyles, userType }) {
  const [timeframe, setTimeframe] = useState(statFilterChoices[3]);
  const [stats, setStats] = useState({});
  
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
    <div className='mb-20 vw-640:mb-30 w-full bg-blue rounded-2xl pt-14 px-12 pb-11'>
      <div className='flex justify-between items-center mb-16'>
        <h2 className={headerStyles + ' text-white text-h4'}> Quick Stats</h2>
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
      <div className='flex flex-wrap'>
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

Stats.defaultProps = {
  userType: 'candidate',
}

Stats.propTypes = {
  headerStyles: PropTypes.string.isRequired,
  userType: PropTypes.string.isRequired,
}

function StatCard({ stat, value }) {
  const deviationPercentage = Math.trunc((value.count - value.prevCount) / value.prevCount * 100);

  let numberStyles = 'text-h2 font-bold font-spaceGrotesk leading-tight';
  if (deviationPercentage > 0) {
    numberStyles += ' text-successGreen';
  } else if (deviationPercentage === 0) {
    numberStyles += ' text-gray';
  } else {
    numberStyles += ' text-errorRed';
  }
  return (
    <div 
      key={stat} 
      className='flex flex-col justify-between h-56 w-56 vw-400:h-60 vw-400:w-72 mr-5 mb-5 bg-white border border-gray border-solid rounded-2xl pl-4 vw-400:pl-8 pb-4 pt-8'
    >
      <div className='font-spaceGrotesk'>
        <h2 className={numberStyles}>{value.count}</h2>
        <p className='text-md'>{stat}</p>
      </div>
      { renderDeviation(deviationPercentage) }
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

function renderDeviation(deviationPercentage) {
  return (
    <div className='flex items-center '>
      { renderStyledDeviation(deviationPercentage) }
    </div>
  )
}

function renderStyledDeviation(deviationPercentage) {
  const textStyles = 'font-spaceGrotesk text-md mr-2 ';
  if ( deviationPercentage > 0 ) {
    return (<>
      <BsArrowUpSquare className='w-6 h-6 mr-2 fill-successGreen' />
      <p className={textStyles + 'text-successGreen'}>{Math.abs(deviationPercentage)}%</p>
    </>)
  } else if ( deviationPercentage === 0 ) {
    return (<>
      <p className={textStyles + 'text-gray'}>N/A</p>
    </>)
  } else {
    return (<>
      <BsArrowDownSquare className='w-6 h-6 mr-2 fill-errorRed' />
      <p className={textStyles + 'text-errorRed'}>{Math.abs(deviationPercentage)}%</p>
    </>)
  }
}