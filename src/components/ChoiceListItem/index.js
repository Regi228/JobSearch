import PropTypes from 'prop-types';
import JobCompanyCardContent from '../ResultCard/JobCompanyContent';

function renderHorizontalRule(isLastItem) {
  if (isLastItem) {
    return null;
  }
  return <hr className='w-full' />;
}

export default function ChoiceListItem({ job, handleClick, isLastItem }) {
  let listItemStyles = 'w-90% h-45 px-4 py-2 m-1 flex flex-col justify-between rounded-2xl cursor-pointer ';

  return (
    <div 
      key={job.id + '-container'}
      className={'multi-select-choice ' + listItemStyles}
      onClick={() => handleClick(job.id)}
    >
      <div className='flex items-center'>
        <img 
          className='object-contain h-35 w-35 ml-12 mr-16'
          src={job.logo}
          alt={job.name}
        />
        <div className='grow'>
          <JobCompanyCardContent 
            type='job'
            data={job}
            isMobile={false} />
        </div>
      </div>
      { renderHorizontalRule(isLastItem) }
    </div>
  )
}

ChoiceListItem.propTypes = {
  job: PropTypes.object.isRequired,
  handleClick: PropTypes.func.isRequired,
  isLastItem: PropTypes.bool
}