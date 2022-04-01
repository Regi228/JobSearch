import PropTypes from 'prop-types';

export default function DashboardHeader({ headerText }) {
  const headerStyles = 'font-spaceGrotesk font-bold text-h1 text-blue ';
  return (
    <h1 className={headerStyles}>{headerText}</h1> 
  )
}

DashboardHeader.propTypes = {
  headerText: PropTypes.string.isRequired,
}