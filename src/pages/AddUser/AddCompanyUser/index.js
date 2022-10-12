import PropTypes from 'prop-types';
import Flag from '../../../assets/icons/flag.svg';
import Search from '../../../assets/icons/search-gray.svg';

export default function AddCompanyUser() {
  const paragraphStyles = 'opacity-70 mb-8';
  let titleStyles = 'font-spaceGrotesk items-center text-md vw-900:text-xl mb-8 ';
  let containerStyles = 'border-solid border-2 border-neutral-300 remove-outline rounded-3xl py-12 px-6 vw-900:px-14 ';

  return (
    <div className='flex flex-col'>
      <div className={ containerStyles + 'bg-sky-100'}>
        <h2 className={ titleStyles + 'text-royalBlue flex'}>
          <img
            src={Flag}
            alt='flag icon'
            className='w-12 h-12 mr-6'
          />
          Step 1: Add Company in Getro or Bullhorn
        </h2>
        <p className={paragraphStyles}>At the moment it not possible to add companies in this system. Company profile data is currently pulled from Getro database due to technical limitations.</p>
        <p className={paragraphStyles}><strong>Reminder:</strong> please identify the company point of contact to associate to the company in Getro.</p>
        <div className='flex mt-8'>
          <ExternalLink
            text='Go to Getro'
            href='https://www.getro.com/'
            addClass='mr-8'
          />
          <ExternalLink
            text='Go to Bullhorn'
            href='https://www.bullhorn.com/'
          />
        </div>
      </div>
      <div className={ containerStyles + 'bg-white mt-12'}>
        <h2 className={ titleStyles }>Step 2: Assign Company Contact(s)</h2>
        <label className='opacity-70 text-sm'>Select career(s) to refer</label>
        <div className='relative'>
          <input
            type='text'
            id='companylookup'
            placeholder='Company lookup'
            className='placeholder-textBlack text-md bg-lightGrey w-full remove-outline rounded-xl border border-solid border-2 border-netural-400 px-4 py-4 mt-2' />
          <img
            src={Search}
            alt='search icon'
            className='absolute right-6 top-6 h-10 w-10 vw-900:h-12 vw-900:w-12'
          />
        </div>
      </div>
    </div>
  )
}


function ExternalLink ({text, link, addClass}) {

  let defaultClass = 'bg-white border-solid border border-sky-700 remove-outline rounded-xl font-roboto text-royalBlue py-4 px-8 text-xs vw-900:text-md ';
  if( addClass ) {
    defaultClass += addClass;
  }
  return (<>
    <a
      href={link}
      className={defaultClass}
    >
      {text}
    </a>
  </>)
}
ExternalLink.propTypes = {
  text: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
  addClass: PropTypes.string
}
