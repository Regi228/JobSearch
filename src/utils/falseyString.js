const falseyArr = [
  '',
  'undefined',
  'false',
  'null',
];

export default function isStringFalsey(str) {
  return !str || falseyArr.includes(str);
}