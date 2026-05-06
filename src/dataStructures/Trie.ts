export class TrieNode {
  children: Map<string, TrieNode>;
  isEndOfWord: boolean;
  products: any[];

  constructor() {
    this.children = new Map();
    this.isEndOfWord = false;
    this.products = [];
  }
}

export class Trie {
  root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  insert(name: string, popularity: number) {
    let node = this.root;

    for (let char of name) {
      if (!node.children.has(char)) {
        node.children.set(char, new TrieNode());
      }
      node = node.children.get(char)!;
    }

    node.isEndOfWord = true;
    node.products.push({ name, popularity });
  }

  searchPrefix(prefix: string): TrieNode | null {
    let node = this.root;

    for (let char of prefix) {
      if (!node.children.has(char)) return null;
      node = node.children.get(char)!;
    }

    return node;
  }

  collectAll(node: TrieNode): any[] {
    let result: any[] = [];

    if (node.isEndOfWord) {
      result.push(...node.products);
    }

    for (let child of node.children.values()) {
      result.push(...this.collectAll(child));
    }

    return result;
  }
}