import PropTypes from 'prop-types';
import ReferralCardContent from '../ResultCard/ReferralContent';

function renderHorizontalRule(isLastItem) {
  if (isLastItem) {
    return null;
  }
  return <hr className='w-full' />;
}

export default function ChoiceListItem({ job, handleClick, currentlyChosen, isLastItem }) {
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
          <ReferralCardContent 
            data={job} 
            currentlyChosen={currentlyChosen}
          />
        </div>
      </div>
      { renderHorizontalRule(isLastItem) }
    </div>
  )
}

ChoiceListItem.propTypes = {
  job: PropTypes.object.isRequired,
  handleClick: PropTypes.func.isRequired,
  currentlyChosen: PropTypes.bool,
  isLastItem: PropTypes.bool
}