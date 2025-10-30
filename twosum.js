'use strict';

process.stdin.resume();
process.stdin.setEncoding('utf-8');

let inputString = '';
let currentLine = 0;

process.stdin.on('data', inputStdin => {
    inputString += inputStdin;
});

process.stdin.on('end', _ => {
    inputString = inputString.trim().split('\n').map(string => {
        return string.replace(/\s+/g, " ").trim();
    });
    main();
});

function readLine() {
    return inputString[currentLine++];
}

function readIntArr() {
    let str = readLine();
    str = str.split(" ");
    let arr = [];
    for ( let i = 0; i < str.length; i++ ) {
        arr.push(parseInt(str[i], 10));
    }
    return arr;
}

function print(x) {
    process.stdout.write(x + "");
}
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    const hm = new Map();

    for(let j=0;j<nums.length;j++){
        let x = target-nums[j];

        if(hm.has(x)){
            let i = hm.get(x);
            return [i, j];
        }
        hm.set(nums[j],j);
    }
    return [0,0];
}

function main() {
    let n = parseInt(readLine(), 10);
    let nums = readIntArr();
    let target = parseInt(readLine(), 10);
    let result = twoSum(nums, target);
    console.log(result[0], result[1]);
}