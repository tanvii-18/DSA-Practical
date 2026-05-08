const arr = [1, 2, 2, 3, 4, 4, 5];

function removeDuplicates(arr) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (!res.includes(arr[i])) {
      res.push(arr[i]);
    }
  }
  return res;
}

console.log(removeDuplicates(arr));
