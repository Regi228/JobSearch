import PropTypes from 'prop-types';

export default function TabContainer({ tabChoices, activeTab, setActiveTab }) {
  return (
    <div className='absolute top-0 left-1/2 w-fit flex gap-spacing-s vw-768:gap-spacing-xxl-2 justify-around bg-[#e7f0f8] border border-royalBlue border-solid rounded-full py-5 px-8 -translate-x-1/2 -translate-y-1/2'>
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
  let tabStyles = 'px-14 py-3 rounded-full cursor-pointer Mobile-Body-textmobile-text-size-large-2 ';
  tabStyles += activeTab === choice ? 'bg-royalBlue text-white' : 'bg-white text-royalBlue hover:bg-aquaBlue hover:text-white ';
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