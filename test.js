function fibsRec(n) {
    console.log("This was printed recursively");

    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const previous = fibsRec(n - 1);
    const nextNumber = previous[previous.length - 1] + previous[previous.length - 2];

    return [...previous, nextNumber];
}

console.log(fibsRec(8));

function fibsIter(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    
    const result = [0, 1];
    
    for (let i = 2; i < n; i++) {
        const nextNumber = result[result.length - 1] + result[result.length - 2];
        result.push(nextNumber);
    }
    
    return result;
}

function SortMerge(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    const mid = Math.floor(arr.length / 2);
    const left = SortMerge(arr.slice(0, mid));
    const right = SortMerge(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}

console.log(SortMerge([38, 27, 43, 3, 9, 82, 10])); // Output: [3, 9, 10, 27, 38, 43, 82]
console.log(SortMerge([5, 2, 9, 1, 5, 6])); // Output: [1, 2, 5, 5, 6, 9]