import { useState } from 'react';
import PropTypes from 'prop-types';
import PageHeader from '../../components/PageHeader';
import AdvancedSearch from '../../features/AdvancedSearch';
import AdvancedSearchPublic from '../../features/AdvancedSearchPublic';
import { VscBriefcase as CareerIcon } from 'react-icons/vsc';
import { MdSearch as SearchIcon } from 'react-icons/md';
import Dashboard from '../../components/DashboardPublic';
import useWindowDimensions from '../../hooks/windowDimensions';

import AuthService from '../../services/auth';

export default function Companies() {
  const { width } = useWindowDimensions();
  let userType = AuthService.getUserRole();
  const loggedIn = AuthService.loggedIn();
  const [toggle, setToggle] = useState(false);
  const sectionStylesLog = 'ml-10 mr-10 vw-640:ml-20 vw-640:mr-20 vw-1280:ml-0';
  const sectionStyles = '';

  function togglePassState() {
    setToggle(toggle => !toggle);
  }

  return (
    <section className={ loggedIn ? sectionStylesLog : sectionStyles }>
      <RenderHeader
        loggedIn={loggedIn}
        userType={userType}
        togglePassState={togglePassState}
      />
      <div 
        className={ width <= 990 ? 'px-[5%]' 
          : !loggedIn ? 'px-[15%]' 
            : ''
        }>
        <RenderAdvancedSearch
          loggedIn={loggedIn}
          toggle={toggle}
        />
      </div>
    </section>
  )
}

function RenderHeader({loggedIn, userType, togglePassState}) {
  if( loggedIn ) {
    return (<>
      <PageHeader
        headerText={userType === 'coordinator' ? 'Careers List' : 'Search Results'}
        IconComponent={userType === 'coordinator' ? CareerIcon : SearchIcon}
        backButton={true}
      />
    </>)
  }
  return (<>
    <Dashboard togglePassState={togglePassState} />
  </>)
}
RenderHeader.propTypes = {
  loggedIn: PropTypes.bool,
  userType: PropTypes.string,
  togglePassState: PropTypes.func
}

function RenderAdvancedSearch({loggedIn, toggle}) {
  if( !loggedIn) {
    return (<>
      <AdvancedSearchPublic
        disabledTabs
        toggle={toggle}
      />
    </>)
  }
  return (<>
    <AdvancedSearch disabledTabs />
  </>)
}
RenderAdvancedSearch.propTypes = {
  loggedIn: PropTypes.bool,
  toggle: PropTypes.bool
}
