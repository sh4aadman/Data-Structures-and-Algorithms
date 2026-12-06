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

  isBalanced() {
    if (!this.root) return true;

    const minDepth = (node) => {
      if (!node) return 0;
      return 1 + Math.min(minDepth(node.left), minDepth(node.right));
    };

    const maxDepth = (node) => {
      if (!node) return 0;
      return 1 + Math.max(maxDepth(node.left), maxDepth(node.right));
    };

    return maxDepth(this.root) - minDepth(this.root) <= 1;
  }
}

// Time Complexity - O(n) | n = Number of the nodes in the Binary Search Tree
// Space Complexity - O(h) | h = Height of the Binary Search Tree (Recursive Stack)
