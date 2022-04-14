import PropTypes from 'prop-types';
import UnlabeledContent from './UnlabeledContent';
import { startCase } from 'lodash';

export default function SectionContent({ contentObject }) {
  const singleProperty = Object.keys(contentObject).length === 1;
  const propertyName = singleProperty ? Object.keys(contentObject)[0] : '';
  
  const unlabeledContent = ['comments', 'primarySkills', 'expertise'];
  if ( singleProperty && unlabeledContent.includes(propertyName) ) {
    const contentString = !contentObject[propertyName] ? 'None provided' : contentObject[propertyName];
    return <UnlabeledContent contentText={contentString} />
  }
  return renderMultipleProperties(contentObject);
}

SectionContent.propTypes = {
  contentObject: PropTypes.object.isRequired,
}

function renderMultipleProperties(contentObject) {
  return (<>
    { Object.entries(contentObject).map(([key, value]) => {
      if ( !value ) {
        return null;
      }
      const capitalizedKey = startCase(key);
      const labelString = `${capitalizedKey}:`;
      return (
        <div 
          key={key}
          className='flex text-xl text-black70% mb-2'
        >
          <p className='font-bold'>
            {labelString}
          </p>
          <span className='ml-4'>{value}</span>
        </div>
      )
    }) }
  </>)
}