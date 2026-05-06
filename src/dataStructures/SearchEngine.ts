import { Trie } from "./Trie";
import { MaxHeap } from "./MaxHeap";

export class SearchEngine {
  trie: Trie;

  constructor() {
    this.trie = new Trie();
  }

  insert(name: string, popularity: number) {
    this.trie.insert(name, popularity);
  }

  searchTopK(prefix: string, k: number) {
    const node = this.trie.searchPrefix(prefix);
    if (!node) return [];

    const products = this.trie.collectAll(node);

    const heap = new MaxHeap();

    products.forEach((p) => heap.insert(p));

    const result = [];

    for (let i = 0; i < k && heap.heap.length > 0; i++) {
      result.push(heap.extractMax());
    }

    return result;
  }
}