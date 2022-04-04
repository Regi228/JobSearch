import PropTypes from 'prop-types';
import BullhornCompany from './BullhornCompany';
import GetroCompany from './GetroCompany';
export default function CompanyContent({ data, isMobile }) {
  const companySource = data.id.slice(0, 3) === 'bl-' ? 'bullhorn' : 'getro';
  if ( companySource === 'bullhorn' ) {
    return <BullhornCompany 
      data={data}
      isMobile={isMobile} />
  } else {
    return <GetroCompany 
      data={data}
      isMobile={isMobile} />
  }
}

CompanyContent.propTypes = {
  data: PropTypes.object.isRequired, // Shape checking done in children
  isMobile: PropTypes.bool.isRequired
}