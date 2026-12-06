class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    if (typeof value === "number" && !isNaN(value)) {
      if (this.root === null) {
        this.root = new Node(value);
        return this;
      } else {
        var current = this.root;
        while (true) {
          if (value < current.value) {
            if (current.left === null) {
              current.left = new Node(value);
              return this;
            } else {
              current = current.left;
            }
          } else if (value > current.value) {
            if (current.right === null) {
              current.right = new Node(value);
              return this;
            } else {
              current = current.right;
            }
          } else {
            return "duplicate!";
          }
        }
      }
    } else return "Please insert a number";
  }

  findSecondLargest() {
    if (!this.root || (!this.root.left && !this.root.right)) return undefined;

    let parent = null;
    let current = this.root;

    while (current.right) {
      parent = current;
      current = current.right;
    }

    if (current.left) {
      let temp = current.left;
      while (temp.right) {
        temp = temp.right;
      }
      return temp.value;
    }

    return parent.value;
  }
}

// Time Complexity - O(h) | h = Height of the Binary Search Tree
// Space Complexity - O(1)