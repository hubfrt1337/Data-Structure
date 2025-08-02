// JavaScript built-in hashMap

function hash(string){
    let hash = 0;
    for(let i = 0; i < string.length; i++ ){
    hash = hash * 31 + string.charCodeAt(i);
    }
    return hash;
}
class HashMap{
    constructor(){
        this.buckets = new Array(16);
        this.loadFactor = 0.8;
        this.capacity = 0;
    }
    resize(){
        const oldBucket = this.buckets;
        this.buckets = new Array(this.buckets.length * 2);
        this.capacity = 0;
        for(const bucket of oldBucket){
            if(bucket){
                console.log(bucket)
                for(const [key, value] of bucket){
                    this.set(key,value);

                }
            }
        }
    }
    set(key,value){
        const index = hash(key) % this.buckets.length;
        if(!this.buckets[index]){
            this.buckets[index] = [];
        }
        this.buckets[index].push([key, value]);
        this.capacity++;
        if(this.capacity > this.buckets.length * this.loadFactor){
            console.log("running out of space");
            this.resize();
        }
    }
    get(key){
        const index = hash(key) % this.buckets.length;
        if(!this.buckets[index]){
            return false;
        }
        return this.buckets[index][0][1];
    }
    has(key){
        const index = hash(key) % this.buckets.length;
        if(this.buckets[index]){
            return true;
        } else {
            return false;
        }
    }
    remove(key){
        const index = hash(key) % this.buckets.length;
        if(this.buckets[index]){
            const bucket = this.buckets[index];
            for(let i = 0; i < bucket.length; i++){
                if(bucket[i][0] === key){
                    bucket.splice(i, 1);
                }
            }
            this.capacity--;
        }
    }
    length(){
        return this.capacity;
    }
    clear(){
        this.buckets = new Array(16);
        this.capacity = 0;
    }
    keys(){
        const keysArray = [];
        const buckets = this.buckets;
        buckets.forEach(bucket =>{
            bucket.forEach(b =>{
                keysArray.push(b[0])
            })
        })
        return keysArray;
    }
    values(){
        const keysArray = [];
        const buckets = this.buckets;
        buckets.forEach(bucket =>{
            bucket.forEach(b =>{
                keysArray.push(b[1])
            })
        })
        return keysArray;
    }
    entries(){
        const array = [];
        const buckets = this.buckets;
        buckets.forEach(bucket => {
            bucket.forEach(b => {
                array.push(b);
            })
        })
        return array;
    }
}
const map = new HashMap();
map.set("name", "H");
map.set("age", 24);
map.set("name", "k");
//map.clear()
//console.log(map.get("name"));
console.log(map.values())
console.log(map.entries());


