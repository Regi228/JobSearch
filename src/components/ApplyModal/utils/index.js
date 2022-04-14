import { updateCandidate, uploadResume } from '../../../services/API';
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
}

export async function formatApplicationObject( applicationObject, useExistingResume ) {
  const formattedObject = { ...applicationObject };
  delete formattedObject.loading;
  // Adjust relocation property to correct format
  if ( formattedObject.willRelocate === 'Yes' ) {
    formattedObject.willRelocate = 'true';
  } else {
    formattedObject.willRelocate = 'false';
  }
  // Adjust locatedInUS property to correct format and name
  if ( formattedObject.locatedInUS === 'Yes' ) {
    formattedObject.customInt6 = 'true';
  } else {
    formattedObject.customInt6 = 'false';
  }
  // Adjust workAuthorized property to correct format
  if ( formattedObject.workAuthorized === 'Yes' ) {
    formattedObject.workAuthorized = 'true';
  } else {
    formattedObject.workAuthorized = 'false';
  }
  // Get correct ID for race/ethnicity
  for(let [key, value] of Object.entries(ethnicityMap)) {
    if ( formattedObject.ethnicity === value ) {
      formattedObject.ethnicity = ethnicityMap[key];
    }
  }
  // Get correct ID for gender
  for(let [key, value] of Object.entries(genderMap)) {
    if ( formattedObject.gender === value ) {
      formattedObject.gender = genderMap[key];
    }
  }
  // Get correct ID for gender
  for(let [key, value] of Object.entries(genderMap)) {
    if ( formattedObject.gender === value ) {
      formattedObject.gender = genderMap[key];
    }
  }
  // Get correct ID for veteran
  for(let [key, value] of Object.entries(veteranStatusMap)) {
    if ( formattedObject.veteran === value ) {
      formattedObject.veteran = veteranStatusMap[key];
    }
  }
  // Get correct ID for disability
  for(let [key, value] of Object.entries(disabilityMap)) {
    if ( formattedObject.disability === value ) {
      formattedObject.disability = disabilityMap[key];
    }
  }
  if ( !useExistingResume ) {
    console.log('Uploading resume...', formattedObject.newResume);
    const newResumePath = await uploadResume(formattedObject.newResume);
    console.log('New resume path: ', newResumePath);
    formattedObject.resume = newResumePath;
  }
  delete formattedObject.newResume;
  return formattedObject;
}