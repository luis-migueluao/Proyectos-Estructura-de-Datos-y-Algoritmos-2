import { TreeNode } from "./TreeNode";

export class BinaryTree {
  root: TreeNode | null = null;

  insert(value: number) {
    const newNode = new TreeNode(value);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;

    while (true) {
      if (value === current.value) return;

      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      }
    }
  }

  contains(value: number): boolean {
    let current = this.root;

    while (current) {
      if (value === current.value) return true;
      current = value < current.value ? current.left : current.right;
    }

    return false;
  }

  inOrder(node = this.root, res: number[] = []): number[] {
    if (node) {
      this.inOrder(node.left, res);
      res.push(node.value);
      this.inOrder(node.right, res);
    }
    return res;
  }

  preOrder(node = this.root, res: number[] = []): number[] {
    if (node) {
      res.push(node.value);
      this.preOrder(node.left, res);
      this.preOrder(node.right, res);
    }
    return res;
  }

  postOrder(node = this.root, res: number[] = []): number[] {
    if (node) {
      this.postOrder(node.left, res);
      this.postOrder(node.right, res);
      res.push(node.value);
    }
    return res;
  }
}