class TrieNode {
  children: Map<string, TrieNode>;
  endOfWord: boolean;
  word: string | null;

  constructor() {
    this.children = new Map();
    this.endOfWord = false;
    this.word = null;
  }
}

export class Trie {
  private root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  insert(word: string): void {
    let node = this.root;

    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) {
        node.children.set(
          char,
          new TrieNode()
        );
      }

      node = node.children.get(char)!;
    }

    node.endOfWord = true;

    // guarda el nombre original
    node.word = word;
  }

  search(word: string): boolean {
    let node = this.root;

    for (const char of word.toLowerCase()) {
      if (!node.children.has(char)) {
        return false;
      }

      node = node.children.get(char)!;
    }

    return node.endOfWord;
  }

  suggestions(prefix: string): string[] {
    let node = this.root;

    for (const char of prefix.toLowerCase()) {
      if (!node.children.has(char)) {
        return [];
      }

      node = node.children.get(char)!;
    }

    const results: string[] = [];

    this.collectWords(
      node,
      results
    );

    return results;
  }

  private collectWords(
    node: TrieNode,
    results: string[]
  ): void {

    if (
      node.endOfWord &&
      node.word
    ) {
      results.push(node.word);
    }

    for (const [
      _,
      childNode,
    ] of node.children) {

      this.collectWords(
        childNode,
        results
      );
    }
  }
}