export type SongNode = {
  title: string;
  artist: string;
  plays: number;
};

export class MaxHeap {
  private heap: SongNode[];

  constructor() {
    this.heap = [];
  }

  insert(title: string, artist: string, plays: number): void {
    const node: SongNode = {
      title,
      artist,
      plays,
    };

    this.heap.push(node);
    this.bubbleUp();
  }

  private bubbleUp(): void {
    let index = this.heap.length - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.heap[parent].plays >= this.heap[index].plays) {
        break;
      }

      [this.heap[parent], this.heap[index]] = [
        this.heap[index],
        this.heap[parent],
      ];

      index = parent;
    }
  }

  extractMax(): SongNode | undefined {
    if (this.heap.length === 0) {
      return undefined;
    }

    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.sinkDown(0);

    return max;
  }

  private sinkDown(index: number): void {
    const length = this.heap.length;

    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let largest = index;

      if (left < length && this.heap[left].plays > this.heap[largest].plays) {
        largest = left;
      }

      if (right < length && this.heap[right].plays > this.heap[largest].plays) {
        largest = right;
      }

      if (largest === index) {
        break;
      }

      [this.heap[index], this.heap[largest]] = [
        this.heap[largest],
        this.heap[index],
      ];

      index = largest;
    }
  }

  getHeap(): SongNode[] {
    return [...this.heap];
  }
}