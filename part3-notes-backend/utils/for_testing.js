const reverse = (string) => {
  return string.split('').reverse().join('')
}

const average = (array) => {
  const total = array.reduce((sum, value) => sum + value, 0)
  if (array.length === 0) {
    return 0
  }
  return total / array.length
}

module.exports = { reverse, average }