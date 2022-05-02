import PropTypes from 'prop-types';

export default function TabContainer({ tabChoices, activeTab, setActiveTab }) {
  const titleCasedChoices = tabChoices.map(choice => choice.charAt(0).toUpperCase() + choice.slice(1));
  return (
    <div className='w-full flex justify-around bg-white border border-blue border-solid rounded-2xl py-4 my-10'>
      { titleCasedChoices.map(choice => {
        return <TabButton 
          key={choice}
          choice={choice}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      })}
    </div>
  )
}

TabContainer.propTypes = {
  tabChoices: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func.isRequired,
}

function TabButton({ choice, activeTab, setActiveTab }) {
  function handleClick(choice) {
    console.log(choice);
    setActiveTab;
    // setActiveTab(choice);
  }

  const titleCasedActiveTab = activeTab.charAt(0).toUpperCase() + activeTab.slice(1);
  let tabStyles = 'px-11 py-5 rounded-2xl cursor-pointer ';
  tabStyles += titleCasedActiveTab === choice ? 'bg-blue text-white' : 'bg-white text-blue hover:bg-lightBlue hover:text-white ';
  return (
    <button 
      key={choice} 
      className={tabStyles}
      onClick={() => handleClick(choice)}
    >
      {choice}
    </button>
  );
}

TabButton.propTypes = {
  choice: PropTypes.string.isRequired,
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func.isRequired,
}