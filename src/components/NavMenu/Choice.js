import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export default function Choice({ choice, Icon, handleOptionClick, stylesObject }) {

  let choiceLink = '/';
  if (choice !== 'Dashboard') {
    choiceLink += choice.toLowerCase().replace(' ', '-');
  }

  return (
    <div key={choice}>
      <Link 
        to={choiceLink}
        className={stylesObject.linkStyles}
        onClick={handleOptionClick}
      >
        <Icon className={stylesObject.iconStyles} />
        <span className={stylesObject.spanStyles}>{choice}</span>
      </Link>
      <hr className={stylesObject.hrStyles} />
    </div>
  )
}

Choice.propTypes = {
  choice: PropTypes.string.isRequired,
  Icon: PropTypes.func.isRequired,
  handleOptionClick: PropTypes.func.isRequired,
  stylesObject: PropTypes.object.isRequired
}