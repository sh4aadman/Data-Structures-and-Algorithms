// Binary Search Tree (BST) - a node-based hierarchical data structure where elements are organized in a specific sorted order. The core rule of a BST is that for any given node, all values in its left subtree are strictly less than the node's value, and all values in its right subtree are strictly greater than the node's value.

// Properties -
// 01. Max Children: Each node has at most two children (left and right).
// 02. Subtree Rule: Every subtree within a BST must also satisfy the BST property.
// 03. Sorted Traversal: Performing an Inorder Traversal (Left, Root, Right) always visits nodes in ascending order.
// 04. No Duplicates: Standard implementations do not allow duplicate keys to maintain clean lookup boundaries.

// Time Complexities - 
// 01. Search - O(log n)
// 02. Insertion - O(log n)
// 03. Deletion - O(log n)