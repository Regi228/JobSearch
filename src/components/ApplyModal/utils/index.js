import { updateCandidate, uploadFile } from '../../../services/API';
import { ethnicityMap, genderMap, veteranStatusMap, disabilityMap } from '../../../utils/dbFieldMapping';

export function updateCandidateIfNeeded( applicationObject, originalObject ) {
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
  return;
}

export async function formatApplicationObject( applicationObject, useExistingResume ) {
  const formattedObject = {};
  delete formattedObject.loading;
  // Adjust relocation property to correct format
  if ( applicationObject.willRelocate === 'Yes' ) {
    formattedObject.willRelocate = true;
  } else {
    formattedObject.willRelocate = false;
  }
  // Adjust workAuthorized property to correct format
  if ( applicationObject.workAuthorized === 'Yes' ) {
    formattedObject.workAuthorized = true;
  } else {
    formattedObject.workAuthorized = false;
  }

  // Get correct ID for race/ethnicity
  formattedObject.ethnicity = Object.keys(ethnicityMap).find(key => ethnicityMap[key] === applicationObject.ethnicity);
  // Get correct ID for gender
  formattedObject.gender = Object.keys(genderMap).find(key => genderMap[key] === applicationObject.gender);
  // Get correct ID for veteran
  formattedObject.veteran = Object.keys(veteranStatusMap).find(key => veteranStatusMap[key] === applicationObject.veteran);
  // Get correct ID for disability
  formattedObject.disability = Object.keys(disabilityMap).find(key => disabilityMap[key] === applicationObject.disability);
  // Upload new resume if useExistingResume is false
  if ( !useExistingResume ) {
    const newResumePath = await uploadFile('resumes', applicationObject.newResume);
    formattedObject.resume = newResumePath;
  }
  delete applicationObject.newResume;
  return { ...applicationObject, ...formattedObject };
}