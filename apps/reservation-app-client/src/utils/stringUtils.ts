export function convertToCamelCase(str: string) {
  return str
    .toLowerCase()
    .split(' ')
    .map((word, i) => {
      return i === 0
        ? word.toLowerCase()
        : word.replace('/', '').charAt(0).toUpperCase().concat(word.slice(1));
    })
    .join('');
}

export const formatPhoneNumberString = (phoneNumber: string) => {
  const cleaned = phoneNumber.replace(/\D/g, '');
  if (phoneNumber.startsWith('+48')) {
    return `+48 ${cleaned.slice(2, 5)} ${cleaned.slice(5, 8)} ${cleaned.slice(8)}`;
  }

  const match = /(\d{3})(\d{3})(\d{4})/.exec(cleaned);
  return match ? `(${match[1]}) ${match[2]}-${match[3]}` : phoneNumber;
};
