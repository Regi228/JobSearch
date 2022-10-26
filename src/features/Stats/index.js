import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import TimeframeFilter from '../../components/TimeframeFilter';
import { BsArrowUpSquare, BsArrowDownSquare } from 'react-icons/bs';
import { mockCandidateStats, mockCoordinatorStats, mockCompanyStats } from '../../temp/mockStats';

const statFilterChoices = [
  'Today',
  'Last 7 Days',
  'Last 14 Days',
  'Last 30 Days',
  'Last 90 Days'
];

export default function Stats({ userType }) {
  const [timeframe, setTimeframe] = useState(statFilterChoices[3]);
  const [stats, setStats] = useState({});

  function handleFilterChange(choice) {
    setTimeframe(choice);
  }

  useEffect(() => {
    if( userType === 'company' ) {
      setStats({
        'Active Careers Posts': { ...mockCompanyStats['Active Career Posts'][timeframe] },
        'Recommended Candidates': { ...mockCompanyStats['Recommended Candidates'][timeframe] },
        'Introductions Requests': { ...mockCompanyStats['Introductions Requests'][timeframe] },
        'Company Favorites': { ...mockCompanyStats['Company Favorites'][timeframe] },
        'Active Career Post Favorites': { ...mockCompanyStats['Active Career Post Favorites'][timeframe] },
        'Application Invitations Sent': { ...mockCompanyStats['Application Invitations Sent'][timeframe] }                
      })
    }
    if (userType === 'candidate') {
      setStats({
        'Applications': { ...mockCandidateStats.Applications[timeframe] },
        'Invitations': { ...mockCandidateStats.Invitations[timeframe] },
        'Jobs Saved': { ...mockCandidateStats['Jobs Saved'][timeframe] },
        'Companies Saved': { ...mockCandidateStats['Companies Saved'][timeframe] },
      })
    }
    if( userType === 'coordinator' ) {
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
    <div className='mb-20 vw-640:mb-30 w-full bg-aquaBlue rounded-3xl border border-disabledGrey pt-14 px-12 pb-11'>
      <div className='flex flex-wrap justify-between items-center mb-16'>
        <h5 className='text-lightGrey text-h5 mr-10'> Quick Stats</h5>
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
  userType: PropTypes.string.isRequired,
}

function StatCard({ stat, value }) {
  const deviationPercentage = Math.trunc((value.count - value.prevCount) / value.prevCount * 100);

  let numberStyles = 'text-h2 font-medium font-spaceGrotesk leading-tight';
  if (deviationPercentage > 0) {
    numberStyles += ' text-success';
  } else if (deviationPercentage === 0) {
    numberStyles += ' text-midGrey';
  } else {
    numberStyles += ' text-error';
  }
  return (
    <div
      key={stat}
      className='flex flex-[1_1_31%] flex-col justify-between mr-5 mb-5 bg-white rounded-xl pl-4 vw-400:pl-8 pb-4 pt-8'
    >
      <div className='font-spaceGrotesk'>
        <h2 className={numberStyles}>{value.count}</h2>
        <p className='text-md text-charcoal'>{stat}</p>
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
  const textStyles = 'font-spaceGrotesk font-semibold text-md mr-2 ';
  if ( deviationPercentage > 0 ) {
    return (<>
      <BsArrowUpSquare className='w-6 h-6 mr-2 fill-success' />
      <p className={textStyles + 'text-success'}>{Math.abs(deviationPercentage)}%</p>
    </>)
  } else if ( deviationPercentage === 0 ) {
    return (<>
      <p className={textStyles + 'text-midGrey'}>N/A</p>
    </>)
  } else {
    return (<>
      <BsArrowDownSquare className='w-6 h-6 mr-2 fill-error' />
      <p className={textStyles + 'text-error'}>{Math.abs(deviationPercentage)}%</p>
    </>)
  }
}
