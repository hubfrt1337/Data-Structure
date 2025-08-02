// Console printer of 
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};


class Node{
    constructor(data){
        this.data = data;
        this.right = null;
        this.left = null;
    }
}

class Tree{
    constructor(array){
        this.root = this.buildTree(array)
    }
    buildTree(array){
        return this.recursive(array, 0, array.length - 1);
    }
    recursive(array, start, end){
        if(start > end) return null;
        let mid = Math.floor((start + end) / 2);

        let root = new Node(array[mid]);
        root.left = this.recursive(array, start, mid -1);
        root.right = this.recursive(array, mid + 1, end);

        return root;
    }
    insert(value){
        let currentNode = this.root;
        if(typeof value !== "number"){
                return false;
            }

        while(currentNode){
            if(value === currentNode.data){
                return false;
            }
            if(value > currentNode.data){
                if(currentNode.right === null){
                    currentNode.right = new Node(value)
                }
                currentNode = currentNode.right;
            } 
            //i deleted <= operator. Check later if still working
            else if(value < currentNode.data){
                if(currentNode.left === null){
                    currentNode.left = new Node(value);                    return;
                }
                currentNode = currentNode.left;
            } else{
                return;
            }
            
        }    
    }
    deleteItem(value){
        let current = this.root;
        let parent = current;
        if(typeof value !== "number"){
            return false;
        }   
        while(current){
            if(value >= current.data){
                if(value === current.data){
                    if(current === this.root){
                        const succ = succesor(current);
                        const par = findParent(current);
                        console.log(par)
                        console.log(succ)
                        current.data = succ.data;
                        par.left = succ.right;
                        return;
                    }
                    else if(parent.left && parent.left.data === value){
                        if(current.left === null && current.right === null){
                            parent.left = null;
                        }
                        else if(current.left === null){
                            parent.left = current.right;
                        }
                        else if(current.right === null){
                            parent.left === current.left;
                        } else {
                            let succ = succesor(current)
                            succ.left = current.left;
                            if(current == this.root){
                                console.log(this.root)
                            }
                            parent.left = succ;
                            console.log(this.root)
                            console.log("petla?")
                            return;
                        }
                        console.log("lewa")
                    } else if(parent.right && parent.right.data === value){
                        if(current.left === null){
                        parent.right = current.right;
                        } 
                        else if(current.right === null){
                        parent.right = current.left
                        }
                        else {
                            let succ = succesor(current);
                            succ.left = current.left;
                            parent.right = succ;
                        }
                    }

                    return;
                }
                parent = current;
                current = current.right;
                
            }
            else if(value < current.data){
                if(value === current){
                    console.log(current)
                    return;
                }
                parent = current;
                current = current.left;
            } 
        }
    }
    find(root, value){
        if(!root){
            return false;
        }
        if(value === root.data){
            return root;
        }
        if(value > root.data){
            return this.find(root.right, value);
        }
        if(value < root.data){
            return this.find(root.left, value);
            
            
        }
    }
    levelOrderForEach(callback){
        try {
              if(!callback){
                throw new SyntaxError("Need to insert callback")
                
            }
            let current = this.root;
            let queue = [current]
            while (queue.length !== 0){
                if(current.left){
                    queue.push(current.left);
                } 
                if(current.right){
                    queue.push(current.right);
                }
                callback(current)
                queue.shift()
                current = queue[0];
            }
        } catch(err){
            console.log(err)
        }
    }
    preOrderForEach(callback, root){
        if(root === null) return;
        callback(root)
        this.preOrderForEach(callback, root.left);
        this.preOrderForEach(callback, root.right);
    }
    inOrderForEach(callback, root){
        if(root === null) return;
        this.inOrderForEach(callback, root.left);
        callback(root);
        this.inOrderForEach(callback, root.right);
    }
    postOrderForEach(callback, root){
        if(root === null) return;
        this.postOrderForEach(callback, root.left);
        this.postOrderForEach(callback, root.right);
        callback(root);
    }
    height(value){
        const node = this.find(this.root, value);
        if(!node){
            return false
        }
        let height = -1;
        let queue = [node];
        while(queue.length > 0){
            let levelsize = queue.length;
            for(let i = 0; i < levelsize; i++){
                let curr = queue.shift();
                if(curr.left){
                    queue.push(curr.left)
                }
                if(curr.right){
                    queue.push(curr.right);
                }
            }
            height++;
        }
        return height;
    }
    depth(value){
        let curr = this.root;
        let queue = [curr];
        let depth = 0;
        while(queue.length > 0){
            let levelsize = queue.length;
            for(let i = 0; i < levelsize; i++){
            curr = queue.shift();
            if(curr.left){
                queue.push(curr.left)
            }
            if(curr.right){
                queue.push(curr.right)
            }
            if(curr.data === value){
                return depth;
            }
            
            }
            depth++
        }
        return false;
    }
    maxDepth(root){
        if(root === null) return -1;
        let lHeight = this.maxDepth(root.left);
        let rHeight = this.maxDepth(root.right);
        return Math.max(lHeight, rHeight) + 1;
    }
    isBalanced(){
        let balanced = true;
        this.preOrderForEach(node => {
        let current = node;
        let lDepth = this.maxDepth(current.left);
        let rDepth = this.maxDepth(current.right);
        let lower = Math.min(lDepth, rDepth) + 1;
        let higher = Math.max(lDepth, rDepth) + 1;
        if((higher - lower) > 1){
            balanced = false;
            return false;
        }
        }, this.root);
        return balanced;
    }
    rebalanced(){
        let balancedArray = []
        this.inOrderForEach(node => {
            balancedArray.push(node.data)
        }, this.root);
        tree.root = this.buildTree(balancedArray);
    }
}



// help functions/
function succesor(curr){
    curr = curr.right;
    while(curr !== null && curr.left !== null){
        curr = curr.left;
    }
    return curr;
}
function findParent(curr){
    let par;
    curr = curr.right;
    while(curr !== null && curr.left !== null){
        par = curr;
        curr = curr.left;
    }
    return par;
}
function checkValue(node, value){
    if(node.data === value){
        return node;
    } else return false;
}


//sorting
function mergeSort(array){
    if(array.length === 1) return array;

    const mid = Math.floor(array.length / 2);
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
        }else if(right[j] < left[i]){
            result.push(right[j]);
            j++
        } else{
            result.push(left[i]);
            i++;
            j++;
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}



const arr = [1, 32, 26, 17, 19, 66, 89, 92, 75, 47, 25, 34, 36, 38, 47, 41, 11, 19, 99, 50, 21, 29, 59, 54];
const sortedArr = mergeSort(arr)
const tree = new Tree(sortedArr);
console.log("Is the tree balanced? " + tree.isBalanced());

const preArr = [];
const postArr = [];
const inArr = [];
prettyPrint(tree.root);
tree.preOrderForEach(function(node){
    preArr.push(node.data)
}, tree.root);
tree.postOrderForEach(function(node){
    postArr.push(node.data)
}, tree.root);
tree.inOrderForEach(function(node){
    inArr.push(node.data)
}, tree.root);
console.log("PreOrder: " + preArr);
console.log("postOrder: " + postArr);
console.log("InOrder: " + inArr);
tree.insert(101)
tree.insert(104)
tree.insert(105)
tree.insert(107)
tree.insert(111)
tree.insert(134)
console.log("is the tree balanced? " + tree.isBalanced());
prettyPrint(tree.root);
tree.rebalanced();
console.log("Is the tree balanced? " + tree.isBalanced())
prettyPrint(tree.root);






