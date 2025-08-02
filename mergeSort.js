// Sorting algorithm all number from low to top
const numbers = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]
console.log(mergeSort(numbers));
function mergeSort(array){
    // recursion Stop Point
    if(array.length === 1) return array;
    
    // divide array into half
    const mid = Math.floor(array.length / 2);

    // this is restarting till hit Stop Point at the top -- recursion
    const left = mergeSort(array.slice(0, mid));

    const right = mergeSort(array.slice(mid));
    
    return mergeComparison(left, right);
}
    function mergeComparison(left, right){
        const result = [];
        let i = 0;
        let j = 0;

        while(i < left.length && j < right.length){
            if(left[i] < right[j]){
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }
        return result.concat(left.slice(i)).concat(right.slice(j));
    }