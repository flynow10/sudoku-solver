export function padLeft(base: string, padding: number, paddingChar: string) {
  let newStr = base;
  while (newStr.length < padding) {
    newStr = paddingChar + newStr;
  }
  return newStr;
}
