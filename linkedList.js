class LinkedList {

    constructor() {
        this.head = null
    }

    append(value) {
        let node = new Node(value)
        if(!this.head) {
            this.head = node
            return
        }
        let current = this.head
        while(current.nextNode) {
            current = current.nextNode
        }
        return current.nextNode = node
    }

    prepend(value) {
        let node = new Node(value)
        this.head = node
        node.nextNode = this.head
    }

    size() {
        let ListSize = 0
        let current = this.head
        while(current !== null) {
            ListSize++
            current = current.nextNode
        }
        return ListSize
            
    }

    head() {
        if(!this.head) {
            console.log("undefined")
        }
        console.log(`${this.head.value}`)
    }

    tail() {
        if(!this.head) {
            console.log("undefined")
        }
        let current = this.head
        while(current.nextNode) {
            current = current.nextNode
            
        }
        return current.value
    }

    at(index) {
        let current = this.head
        let count = 0
        while(current) {
            if (count === index) return current.value
            current = current.nextNode
            count++
        }
        return undefined
    }

    pop() {
        let current = this.head
        if(!this.head) {
            return undefined
        }
        this.head = current.nextNode
        return current.value
          
    }

    contains(value) {
        let current = this.head
        while(current) {
            if (current.value === value) return true
            current = current.nextNode;
        }
        return false
    }

    findIndex(value) {
        let current = this.head
        let index = 0
        while(current) {
            if (current.value === value) return index
            current = current.nextNode
            index++
        }
        return -1
    }

    toString() {
        let result = ''
        let current = this.head
        if (!this.head) return result
        while(current) {
            result += `( ${current.value} ) -> `
            current = current.nextNode
        }
        return result + 'null'
    }

    insertAt(index,value) {
        const size = this.size()
        if (index < 0 || index > size) 
            throw new RangeError (`This index ${index} is out of bounds`)
        let current = this.head
        for (let i = 0; i < index - 1; i++) {
            current = current.nextNode
        }
        let newNode = new Node(value)
        current = newNode
    }
 
    removeAt(index) {
        const size = this.size()
        if (index < 0 || index > size) 
            throw new RangeError (`This index ${index} is out of bounds`)
        if (index === 0) {
            this.head = this.head.nextNode
            return
        }
        let current = this.head
        for (let i = 0; i < index - 1; i++) {
            current = current.nextNode
        }
        current = current.nextNode.nextNode
            

    }
}

class Node {
    constructor(value = null) {
        this.value = value
        this.nextNode = null
    }
}

const L1 = new LinkedList()
const item1 = L1.append(13)
const item2 = L1.append(77)
const item3 = L1.append(100)

console.log(L1)