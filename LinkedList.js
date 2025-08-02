class Node{
    constructor(value, next = null){
        this.value = value;
        this.next = next;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0;
    }

    // add value to the end
    append(value){
        const newNode = new Node(value);
        if(!this.head){
            this.head = newNode;
            return;
        }
        let current = this.head; 
        while(current.next){
            current = current.next;
        }
        current.next = newNode;
        this.size++;
    }
    //add value in the front
    prepend(value){
        const newNode = new Node(value, this.head);
        this.head = newNode;
        this.size++;
    }
    // return number of all nodes
    total(){
        let total = 0;
        let current = this.head;
        while(current){
            total++
            current = current.next;
            
        }
        return console.log(total);
    }
    // return first node -- Head
    first(){
        return this.head;
    }
    // return tail node -- last node
    tail(){
        let current = this.head;
        while (current){
           if(current.next === null){
                return current;
           } else { current = current.next }
        }
    }
    // return Node hidden at specific index
    at(index){
        if(index > 0 && index > this.size){
            return;
        }
        if(index === 0){
            return console.log(this.head);
        }
        let current = this.head;
        let count = 0;
        while(count < index){
            current = current.next;
            count++;
        }
        console.log(current)

    }
    // remove last Node
    pop(){
        let current = this.head;
        let previous;
        while (current) {
            if(current.next === null){
                this.size--;
                return previous.next = null;
            } else {
                previous = current;
                current = current.next;
            }
        }
    }
    // add Node at specific index
    insertAt(value, index){
        if(index > 0 && index > this.size){
            return;
        }
        if(index === 0){
            this.prepend(value);
            return;
        }
        const newNode = new Node(value);
        let current = this.head;
        let previous;
        let count = 0;
        while(count < index){
            previous = current;
            count ++;
            current = current.next;
        }
        console.log("chyba robi cos")
        
        newNode.next = current;
        previous.next = newNode;
        this.size++;
    }
    // print list to the console
    printList(){
        let current = this.head;
        while(current){
            console.log(current.value);
            current = current.next;
        }
    }
    // check if List contains specific value
    contains(value){
        let current = this.head;
        while(current){
            if(current.value === value){
                return true;
            }
            current = current.next;
        } return false;
    }
    // finds specific value and return his index
    find(value){
        let current = this.head;
        let count = 0;
        while(current){
            if(current.value === value){
                console.log(count);
                return count;
            }
            count ++;
            current = current.next;
        } 
        console.log(null)
        return null;
    }
    // converts list to string, with all values
    toString(){
        let current = this.head;
        let string = ``;
        while (current){
            string += `${current.value} =>`;
            current = current.next;
        }
        console.log(string + null);
    }
    // removes node at specific index
    removeAt(index){
        if(index > 0 && index > this.size){
            return
        }
        if(index === 0){
            return this.head = this.head.next;
        }
        let current = this.head;
        let previous;
        let count = 0;
        while(current){
            if(count === index){
                previous.next = current.next;
                this.size--;
                return;
            }
            count ++;
            previous = current;
            current = current.next;
        }
    }
}


const list = new LinkedList();
list.append('hot dog');
list.append("monkey");
list.prepend("bike");
list.append("eggs");
list.insertAt("sugar", 0);
list.append(123)

list.printList();


list.at(0)
list.removeAt(6);
list.toString()

