"use strict";

const path = require("node:path");

/*
You are running a classroom and suspect that some of your students are passing around the answer to a multiple-choice question in 2D grids of letters. The word may start anywhere in the grid, and consecutive letters can be either immediately below or immediately to the right of the previous letter.
Given a grid and a word, write a function that returns the location of the word in the grid as a list of coordinates. If there are multiple matches, return any one.
grid1 = [
    ['b', 'b', 'b', 'a', 'l', 'l', 'o', 'o'],
    ['b', 'a', 'c', 'c', 'e', 's', 'c', 'n'],
    ['a', 'l', 't', 'e', 'w', 'c', 'e', 'w'],
    ['a', 'l', 'o', 's', 's', 'e', 'c', 'c'],
    ['w', 'o', 'o', 'w', 'a', 'c', 'a', 'w'],
    ['i', 'b', 'w', 'o', 'w', 'w', 'o', 'w'] 
]
word1_1 = ""access""      # [(1, 1), (1, 2), (1, 3), (2, 3), (3, 3), (3, 4)]
word1_2 = ""balloon""     # [(0, 2), (0, 3), (0, 4), (0, 5), (0, 6), (0, 7), (1, 7)]
word1_3 = ""wow""         # [(4, 3), (5, 3), (5, 4)] OR 
                        # [(5, 2), (5, 3), (5, 4)] OR 
                        # [(5, 5), (5, 6), (5, 7)]
word1_4 = ""sec""         # [(3, 4), (3, 5), (3, 6)] OR 
                        # [(3, 4), (3, 5), (4, 5)]    
word1_5 = ""bbaal""       # [(0, 0), (1, 0), (2, 0), (3, 0), (3, 1)]

grid2 = [
  ['a'],
]
word2_1 = ""a""
grid3 = [
    ['c', 'a'],
    ['t', 't'],
    ['h', 'a'],
    ['a', 'c'],
    ['t', 'g']
]
word3_1 = ""cat""
word3_2 = ""hat""
grid4 = [
    ['c', 'c', 'x', 't', 'i', 'b'],
    ['c', 'a', 't', 'n', 'i', 'i'],
    ['a', 'x', 'n', 'x', 'p', 't'],
    ['t', 'x', 'i', 'x', 't', 't']
]
word4_1 = ""catnip""      # [(1, 0), (1, 1), (1, 2), (1, 3), (1, 4), (2, 4)] OR
                        # [(0, 1), (1, 1), (1, 2), (1, 3), (1, 4), (2, 4)]

All test cases:
search(grid1, word1_1) => [(1, 1), (1, 2), (1, 3), (2, 3), (3, 3), (3, 4)]
search(grid1, word1_2) => [(0, 2), (0, 3), (0, 4), (0, 5), (0, 6), (0, 7), (1, 7)]
search(grid1, word1_3) => [(4, 3), (5, 3), (5, 4)] OR 
                          [(5, 2), (5, 3), (5, 4)] OR 
                          [(5, 5), (5, 6), (5, 7)]
search(grid1, word1_4) => [(3, 4), (3, 5), (3, 6)] OR
                          [(3, 4), (3, 5), (4, 5)]                           
search(grid1, word1_5) => [(0, 0), (1, 0), (2, 0), (3, 0), (3, 1)]
search(grid2, word2_1) => [(0, 0)]
search(grid3, word3_1) => [(0, 0), (0, 1), (1, 1)]
search(grid3, word3_2) => [(2, 0), (3, 0), (4, 0)]
search(grid4, word4_1) => [(1, 0), (1, 1), (1, 2), (1, 3), (1, 4), (2, 4)] OR
                          [(0, 1), (1, 1), (1, 2), (1, 3), (1, 4), (2, 4)]
Complexity analysis variables:
r = number of rows
c = number of columns
w = length of the word
*/

const word1_2 = "balloon";
const word1_3 = "wow";
const word1_4 = "sec";
const word1_5 = "bbaal";
const grid2 = [
  ['a']
];
const word2_1 = "a";
const grid3 = [
  ['c', 'a'],
  ['t', 't'],
  ['h', 'a'],
  ['a', 'c'],
  ['t', 'g']
];
const word3_1 = "cat";
const word3_2 = "hat";
const grid4 = [
  ['c', 'c', 'x', 't', 'i', 'b'],
  ['c', 'a', 't', 'n', 'i', 'i'],
  ['a', 'x', 'n', 'x', 'p', 't'],
  ['t', 'x', 'i', 'x', 't', 't']
];
const word4_1 = "catnip";




function identfiyword(grid1,word1_1){

  const rows = grid1.length;
  const cols = grid1[0].length

  function dfs(r,c,i,p){
    
    if(i===word1_1.length){
      return true;
    }

    if(r<0||c<0||r>=rows||c>=cols|| grid1[r][c] !== word1_1[i]){
      return false;
    }
    p.push([r,c]);
    if(dfs(r+1,c,i+1,p)){
      return true;
    }
    if(dfs(r,c+1,i+1,p)){
      return true;
    }
    p.pop();
    return false;
  }
  for(let r=0; r<rows; r++){
    for(let c=0; c<cols;c++){

      let path =[];
      if(dfs(r,c,0,path)){
        return path;
      }
    }
  }
return [];
}

const grid1 = [
  ['b', 'b', 'b', 'a', 'l', 'l', 'o', 'o'],
  ['b', 'a', 'c', 'c', 'e', 's', 'c', 'n'],
  ['a', 'l', 't', 'e', 'w', 'c', 'e', 'w'],
  ['a', 'l', 'o', 's', 's', 'e', 'c', 'c'],
  ['w', 'o', 'o', 'w', 'a', 'c', 'a', 'w'],
  ['i', 'b', 'w', 'o', 'w', 'w', 'o', 'w']
];
const word1_1 = "access";

console.log(identfiyword(grid1,word1_1));
