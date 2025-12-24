// src/js/utils.js

export function generatePrice(code) {
  const min = 120000;
  const max = 35000;

  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash += code.charCodeAt(i);
  }

  return min + (hash % (max - min));
}
