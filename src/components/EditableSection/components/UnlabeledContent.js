import PropTypes from 'prop-types';
import DocViewer, { DocViewerRenderers } from 'react-doc-viewer';

export default function UnlabeledContent({ contentText, propertyName }) {
  if ( propertyName === 'resume' ) {
    return renderResumePreview(contentText);
  }
  return <p className='text-xl'>{contentText}</p>
}

UnlabeledContent.propTypes = {
  contentText: PropTypes.string,
  propertyName: PropTypes.string,
}

function renderResumePreview(resumeURL) {
  return <DocViewer 
    documents={ [{ uri: resumeURL}] } // Requires an array of objects with URIs 
    pluginRenderers={ DocViewerRenderers }
    config={{
      header: {
        disableFileName: true,
      }
    }}/>;
}