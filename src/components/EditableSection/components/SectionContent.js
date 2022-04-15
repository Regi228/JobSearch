import PropTypes from 'prop-types';
import UnlabeledContent from './UnlabeledContent';
import Property from './Property';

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
      return <Property
        key={key}
        name={key}
        value={value}
      />
    }) }
  </>)
}