export class MaxHeap {
  heap: any[];

  constructor() {
    this.heap = [];
  }

  insert(value: any) {
    this.heap.push(value);
    this.bubbleUp();
  }

  bubbleUp() {
    let index = this.heap.length - 1;

    while (index > 0) {
      let parent = Math.floor((index - 1) / 2);

      if (this.heap[parent].popularity >= this.heap[index].popularity) break;

      [this.heap[parent], this.heap[index]] = [this.heap[index], this.heap[parent]];
      index = parent;
    }
  }

  extractMax() {
    if (this.heap.length === 1) return this.heap.pop();

    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.bubbleDown();

    return max;
  }

  bubbleDown() {
    let index = 0;

    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let largest = index;

      if (
        left < this.heap.length &&
        this.heap[left].popularity > this.heap[largest].popularity
      ) {
        largest = left;
      }

      if (
        right < this.heap.length &&
        this.heap[right].popularity > this.heap[largest].popularity
      ) {
        largest = right;
      }

      if (largest === index) break;

      [this.heap[index], this.heap[largest]] = [this.heap[largest], this.heap[index]];
      index = largest;
    }
  }
}