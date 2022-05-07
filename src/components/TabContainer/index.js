import PropTypes from 'prop-types';

export default function TabContainer({ tabChoices, activeTab, setActiveTab }) {
  return (
    <div className='w-full flex justify-around bg-white border border-royalBlue border-solid rounded-2xl py-4 my-10'>
      { tabChoices.map(choice => {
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
    setActiveTab(choice);
  }

  const titleCasedTab = choice.charAt(0).toUpperCase() + choice.slice(1);
  let tabStyles = 'px-11 py-5 rounded-2xl cursor-pointer ';
  tabStyles += activeTab === choice ? 'bg-royalBlue text-white' : 'bg-white text-royalBlue hover:bg-blue hover:text-white ';
  return (
    <button 
      key={choice} 
      className={tabStyles}
      onClick={() => handleClick(choice)}
    >
      {titleCasedTab}
    </button>
  );
}

TabButton.propTypes = {
  choice: PropTypes.string.isRequired,
  activeTab: PropTypes.string,
  setActiveTab: PropTypes.func.isRequired,
}