import isStringFalsey from './falseyString';

export function formatCandidateData(candidateData) {
  const formattedData = {...candidateData};

  for (const key in formattedData) {
    if (isStringFalsey(formattedData[key])) {
      formattedData[key] = undefined;
    }
  }

  formattedData.address = buildAddress(candidateData);
  formattedData.avatar = formatAvatarUrl(candidateData.avatar, candidateData.firstname, candidateData.lastname);
  if ( isStringFalsey(candidateData.occupation) && isStringFalsey(candidateData.companyName) ) {
    formattedData.occupationString = 'No Occupation Provided';
  } else {
    const occupation = !isStringFalsey(candidateData.occupation) ? candidateData.occupation : 'N/A';
    const companyName = !isStringFalsey(candidateData.companyName) ? candidateData.companyName : 'N/A';
    formattedData.occupationString = `${occupation} at ${companyName}`;
  }
  formattedData.comments = candidateData.comments || 'No comments provided';
  formattedData.phone = formatPhoneNumber(candidateData.phone);
  formattedData.expertise = candidateData.expertise || 'No Expertise Chosen';
  formattedData.skills = candidateData.skills || 'No Skills Chosen';

  return formattedData;
}

export function formatAvatarUrl(avatarUrl, firstName = 'A', lastName = 'A') {
  if ( avatarUrl && !isStringFalsey(avatarUrl) ) {
    return avatarUrl;
  }
  return `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=0D8ABC&color=fff&size=256`;
}

export function formatPhoneNumber(phoneNumberString) {
  if ( !phoneNumberString ) {
    return 'No Phone Number Provided';
  }
  if ( phoneNumberString.includes('-') ) { // Reset dashes. Will re-add dashes in correct format
    phoneNumberString = phoneNumberString.replace(/-/g, '');
  }
  if (phoneNumberString.length === 10) {
    const areaCode = phoneNumberString.slice(0, 3);
    const firstThree = phoneNumberString.slice(3, 6);
    const lastFour = phoneNumberString.slice(6, 10);
    return `(${areaCode}) ${firstThree}-${lastFour}`;
  }
  if ( phoneNumberString[0] === '+' ) {
    const internationalCode = phoneNumberString.slice(0, 2);
    const areaCode = phoneNumberString.slice(2, 5);
    const firstThree = phoneNumberString.slice(5, 8);
    const lastFour = phoneNumberString.slice(8, 12);
    return `${internationalCode} (${areaCode}) ${firstThree}-${lastFour}`;
  }
  return phoneNumberString;
}

export function buildAddress(candidateData) {
  const { address1, address2, city, state, zip } = candidateData;
  const addressArr = [address1, address2, city, state, zip];
  let address = '';
  addressArr.forEach(line => {
    if (line && !isStringFalsey(line)) {
      address += `${line}, `;
    }
  });
  if ( address === '' ) {
    return 'No Address Provided';
  }
  return address.slice(0, -2);
}