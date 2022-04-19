import PropTypes from 'prop-types';
import checkmarkIcon from '../../assets/images/checkmark.png';
import { Wrapper, Button, Menu, MenuItem } from 'react-aria-menubutton';

const MULTI_SELECT = 'multi-select';

export default function AccessibleDropdown(props) {
  const {
    type,
    name,
    placeholder,
    onChange,
    choices,
    currentChosen, 
    baseStyles, 
    marginBottom,
    inputHeight,
  } = props;

  function handleSelection(choice) {
    if ( type === MULTI_SELECT ) {
      if (currentChosen.includes(choice)) {
        onChange(name, currentChosen.filter(item => item !== choice));
      } else {
        onChange(name, [...currentChosen, choice]);
      }
    } else { // single select
      onChange(name, choice);
    }
  }

  let containerStyles = 'relative h-20 w-full ';
  containerStyles += marginBottom ? marginBottom : 'mb-16 ';
  const rootClass = 'absolute top-full w-full max-h-140 overflow-y-auto bg-white text-blue font-bold px-10 py-8 z-10 shadow-resultCardShadow';
  
  const closeMenuOnSelect = type === MULTI_SELECT ? false : true;
  return (
    <Wrapper
      className={containerStyles}
      onSelection={handleSelection}
      closeOnSelection={ closeMenuOnSelect }
    >
      <Button className={baseStyles + inputHeight + 'text-blue mb-0 flex items-center cursor-pointer'}>
        { buttonText(name, placeholder, currentChosen) }
      </Button>
      <Menu 
        className='MyMenuButton-menu'
      >
        <ul 
          name={name}
          className={rootClass}
        >
          { renderMenuItems(choices, currentChosen) }
        </ul>
      </Menu>
    </Wrapper>
  );
}

AccessibleDropdown.defaultProps = {
  choices: [],
};

AccessibleDropdown.propTypes = {
  type: PropTypes.string,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  onChange: PropTypes.func,
  choices: PropTypes.array,
  currentChosen: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string)
  ]),
  baseStyles: PropTypes.string,
  marginBottom: PropTypes.string,
  inputHeight: PropTypes.string,
}

function buttonText(name, placeholder, currentChosen) {
  let buttonString = placeholder;
  if (currentChosen) {
    if (Array.isArray(currentChosen) && currentChosen.length > 0) {
      buttonString = currentChosen.join(', ');
    } else {
      buttonString = currentChosen;
    }
  } else {
    if (name === 'experienceYears') {
      return 'Years of Experience';
    }
  }

  return buttonString;
}

function renderMenuItems(choices, currentChosen) {
  return choices.map( (choice, index) => {
    return (
      <li key={choice}>
        <MenuItem 
          className='cursor-pointer flex items-center justify-between'
          value={choice}
        >
          <span>{choice}</span>
          {renderActiveIcon(choice, currentChosen)}
        </MenuItem>
        { renderHorizontalRule(index, choices.length) }
      </li>
    );
  });
}

function renderActiveIcon(choice, currentChosen) {
  if (choice === currentChosen || currentChosen.includes(choice)) {
    return(
      <img 
        src={checkmarkIcon} 
        alt="checkmark" 
        className="w-8 h-8 mr-2" />
    )
  }
}

function renderHorizontalRule(index, arrayLength) {
  if (index !== arrayLength - 1) {
    return (
      <hr className='border-blue border-1.5 border-solid my-2' />
    )
  }
}