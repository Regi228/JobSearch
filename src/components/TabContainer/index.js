import PropTypes from 'prop-types';

export default function TabContainer({ tabChoices, activeTab, setActiveTab }) {
  function handleClick(choice) {
    setActiveTab(choice);
  }

  const titleCasedChoices = tabChoices.map(choice => choice.charAt(0).toUpperCase() + choice.slice(1));
  const titleCasedActiveTab = activeTab.charAt(0).toUpperCase() + activeTab.slice(1);
  return (
    <div className='w-full flex justify-around bg-white border border-blue border-solid rounded-2xl py-4'>
      { titleCasedChoices.map(choice => {
        const tabStyles = titleCasedActiveTab === choice ? 'bg-blue text-white' : 'bg-white text-blue';
        return (
          <button 
            key={choice} 
            className={`${tabStyles} px-11 py-5 rounded-2xl cursor-pointer`}
            onClick={() => handleClick(choice)}
          >
            {choice}
          </button>
        );
      })}
    </div>
  )
}

TabContainer.propTypes = {
  tabChoices: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func.isRequired,
}