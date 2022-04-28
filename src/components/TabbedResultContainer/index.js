import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import ResultCard from '../ResultCard';
import LoadingSpinner from '../LoadingSpinner';

function getTypeByTabName(tabName) {
  switch(tabName) {
    case 'companies':
      return 'company';
    case 'candidates':
      return 'candidate';
    case 'jobs': // fall-through
    default:
      return 'job';
  }
}

export default function TabbedResultContainer({ dataObj, activeTab, setActiveTab, loading }) {
  const availableTabs = Object.keys(dataObj);
  if ( availableTabs.includes('loading') ) {
    availableTabs.splice(availableTabs.indexOf('loading'), 1);
  }

  const getActiveData = () => {
    const newActiveData = dataObj[activeTab];
    if ( !newActiveData || !newActiveData.length ) {
      return [];
    }

    return newActiveData.slice(0, 5); // Only show 5 results
  }
  
  const initialData = getActiveData();
  const [activeData, setActiveData] = useState(initialData);

  useEffect(() => { // Ensures re-render if dataObj prop changes (i.e. search input changes)
    const newActiveData = getActiveData();
    setActiveData(newActiveData);
  }, [dataObj]);

  function handleTabClick(tab) {
    if ( tab === activeTab ) { return; }
    const newActiveData = getActiveData();
    setActiveTab(tab);
    setActiveData(newActiveData);
  }

  const resultsContainerStyles = 'w-full border-solid border-2 border-blue rounded-2xl';
  const linkStyles = 'font-spaceGrotesk font-bold text-md text-blue w-full px-10 mb-6';
  const baseTabStyles = 'capitalize px-5 py-4 text-md font-bold ';
  const activeTabStyles = baseTabStyles + 'bg-white text-blue rounded-t-2xl';
  const inactiveTabStyles = baseTabStyles + 'bg-blue text-white';

  return (
    <div className={resultsContainerStyles}>
      <div className='flex w-full bg-blue mb-8'>
        {availableTabs.map(tab => {
          const tabStyles = activeTab === tab ? activeTabStyles : inactiveTabStyles;
          function handleClick() {
            handleTabClick(tab);
          }
          
          return (
            <button
              key={tab}
              className={tabStyles}
              onClick={handleClick}
            >
              {tab}
            </button>
          )
        }
        )}
      </div>
      { renderResults(activeData, activeTab, loading, linkStyles) }
    </div>
  )
}

TabbedResultContainer.defaultProps = {
  dataObj: {
    jobs: [],
    companies: [],
    candidates: []
  },
}

TabbedResultContainer.propTypes = {
  dataObj: PropTypes.shape({
    candidates: PropTypes.arrayOf(PropTypes.object),
    companies: PropTypes.arrayOf(PropTypes.object),
    jobs: PropTypes.arrayOf(PropTypes.object),
    loading: PropTypes.bool,
  }).isRequired,
  activeTab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
  loading: PropTypes.bool
}

function renderResults(activeData, activeTab, loading, linkStyles) {
  if ( loading ) {
    return (
      <div className='h-200'>
        <LoadingSpinner />
      </div>
    );
  }
  if ( !activeData.length ) {
    return (
      <div className='h-200'>
        <p className='text-center text-blue text-md font-bold'>No results found</p>
      </div>
    );
  }

  const linkTo = activeTab === 'jobs' ? 'careers' : activeTab;
  return (<>
    <div className='px-10 '>
      {activeData.map(result => 
        <ResultCard
          key={result.id}
          type={getTypeByTabName(activeTab)}
          data={result} 
        />
      )}
    </div>
    <Link 
      to={`/${linkTo}`}
      className={linkStyles}
    >
      {'View All >'}
    </Link>
  </>)
}