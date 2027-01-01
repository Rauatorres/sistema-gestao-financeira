export default function formatWithLeadingZero(numberString: number) {
  if (numberString < 10) {
    return '0' + numberString;
  } else {
    return numberString;
  }
}
