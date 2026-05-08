// check if linked list is circular or not

class Node {
  constructor(val) {
    this.data = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  insert(val) {
    let node = new Node(val);

    if (this.head === null) {
      this.head = node;
      return;
    }

    let current = this.head;

    while (current.next !== null) {
      current = current.next;
    }

    current.next = node;
  }

  isCircular() {
    let a = this.head;
    let b = this.head;
    while (b !== null && b.next !== null) {
      a = a.next;
      b = b.next.next;
      if (a === b) {
        return true;
      }
    }
    return false;
  }

  print() {
    let current = this.head;

    while (current !== null) {
      console.log(current.data);
      current = current.next;
    }
  }
}

let list = new LinkedList();
list.insert(7);
list.insert(9);
list.insert(5);
list.insert(99);
list.insert(57);
list.insert(0);
list.insert(3);

list.print();
console.log(list.isCircular());
