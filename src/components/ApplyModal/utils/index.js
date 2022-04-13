import { updateCandidate } from '../../../services/API';

export function updateCandidateIfNeeded(applicationObject, originalObject) {
  const valuesToUpdate = {};
  for ( let key in applicationObject ) {
    if ( applicationObject[key] !== originalObject[key] ) {
      valuesToUpdate[key] = applicationObject[key];
    }
  }
  if ( Object.keys(valuesToUpdate).length > 0 ) {
    console.log('Updating user with new values:', valuesToUpdate);
    updateCandidate(valuesToUpdate) // Using .then vs await since the response isn't needed for functionality, no need to wait for it
      .then(res => console.log('Updated user: ', res));
  }
}