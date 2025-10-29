function bubbleSort(arr) {
  // In-place bubble sort with early-exit optimization
  let n = arr.length;
  let swapped;

  for (let end = n - 1; end > 0; end--) {
    swapped = false;
    for (let i = 0; i < end; i++) {
      if (arr[i] > arr[i + 1]) {
        // swap adjacent values
        const tmp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = tmp;
        swapped = true;
      }
    }
    if (!swapped) break; // already sorted
  }

  return arr; // ✅ important: return the array
}

module.exports = bubbleSort;
