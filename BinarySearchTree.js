
const array = [10, 2 , 7, 15, 23, 6]
function Node(value){
    this.value = value;
    this.left = null;
    this.right = null;
}

function insertNode(tree, value){
    if(!tree) return new Node(value);
    if(value < tree.value) {
        tree.left = insertNode(tree.left,value)
    } else {
        tree.right = insertNode(tree.right, value)
    }
    return tree;
}

let tree = null;
for (let value of array){
    tree = insertNode(tree, value)
}
console.log(tree)

// szukanie wartosci
function search(node, value){
    if(!node) return false;
    if(value === node.value) return true;
    if(value < node.value) return search(node.left, value);
    return search(node.right, value)
}
console.log(search(tree, 23))