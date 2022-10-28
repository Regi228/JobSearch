import PropTypes from 'prop-types';

export const PreferenceItem = ({ toggled, label, fieldName, onUpdate }) => {
  const enabledButtonStyle = 'bg-green text-white'
  const disabledButtonStyle = 'bg-grey300'

  const buttonStyles = toggled ? enabledButtonStyle : disabledButtonStyle

  const enabledToggleStyles = 'translate-x-12'
  const disabledToggleStyles = 'translate-x-0'

  const toggleStyles = toggled ? enabledToggleStyles : disabledToggleStyles

  return (
    <div className='flex flex-col mt-5'>
      <div className='flex space-x-16'>
        <button
          type="button" 
          name="featured"
          className={`${buttonStyles} relative inline-flex h-12 w-24 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
          role="switch"
          aria-checked={toggled}
          onClick={() => onUpdate({[fieldName]: !toggled})}>
          <span className="sr-only">{label}</span>
          <span 
            aria-hidden="true" 
            className={`${toggleStyles} pointer-events-none inline-block h-10 w-10 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}>
          </span>
        </button>
        <label 
          htmlFor='featured' 
          className='text-lg font-roboto text-black70%'>
          {label}
        </label>
      </div>
    </div>
  )
}

PreferenceItem.propTypes = {
  userId: PropTypes.object.isRequired,
  toggled: PropTypes.object.isRequired,
  fieldName: PropTypes.object.isRequired,
  label: PropTypes.object.isRequired,
  onUpdate: PropTypes.object.isRequired,
}