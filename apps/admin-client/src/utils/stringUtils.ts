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

export const kebabToTitle = (kebab: string) => {
  return kebab
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
};

export const toTitleCase = (str: string) => {
  return str
    .split(' ')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ');
};
