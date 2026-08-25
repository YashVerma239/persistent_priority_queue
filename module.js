const fs = require("fs");
const path = require("path");

class PersistentPriorityQueue {
  constructor() {
    this.storagePath = path.join(__dirname, "storage.json");
    this.minHeap = [];
    this.maxHeap = [];
    this.nextId = 1;
    this.loadData();
  }

  loadData() {
    if (!fs.existsSync(this.storagePath)) {
      this.saveData();
      return;
    }

    const data = fs.readFileSync(this.storagePath, "utf8");

    if (!data.trim()) {
      this.saveData();
      return;
    }

    const parsed = JSON.parse(data);

    this.nextId = parsed.nextId || 1;
    const items = parsed.items || [];

    this.minHeap = [...items];
    this.maxHeap = [...items];
    this.rebuildHeaps();
  }

  saveData() {
    const data = {
      nextId: this.nextId,
      items: this.minHeap
    };

    fs.writeFileSync(this.storagePath, JSON.stringify(data, null, 2));
  }

  swap(heap, i, j) {
    [heap[i], heap[j]] = [heap[j], heap[i]];
  }

  bubbleUp(heap, index, isMinHeap = true) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      const shouldSwap = isMinHeap
        ? heap[index].priority < heap[parent].priority
        : heap[index].priority > heap[parent].priority;

      if (!shouldSwap) break;

      this.swap(heap, index, parent);
      index = parent;
    }
  }

  bubbleDown(heap, index, isMinHeap = true) {
    const length = heap.length;

    while (true) {
      let target = index;

      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (
        left < length &&
        (isMinHeap
          ? heap[left].priority < heap[target].priority
          : heap[left].priority > heap[target].priority)
      ) {
        target = left;
      }

      if (
        right < length &&
        (isMinHeap
          ? heap[right].priority < heap[target].priority
          : heap[right].priority > heap[target].priority)
      ) {
        target = right;
      }

      if (target === index) break;

      this.swap(heap, index, target);
      index = target;
    }
  }

  rebuildHeaps() {
    this.maxHeap = [...this.minHeap];

    for (let i = Math.floor(this.minHeap.length / 2) - 1; i >= 0; i--) {
      this.bubbleDown(this.minHeap, i, true);
    }

    for (let i = Math.floor(this.maxHeap.length / 2) - 1; i >= 0; i--) {
      this.bubbleDown(this.maxHeap, i, false);
    }
  }

  insert(priority, value) {
    const item = {
      id: this.nextId++,
      priority,
      value
    };

    this.minHeap.push(item);
    this.bubbleUp(this.minHeap, this.minHeap.length - 1, true);

    this.maxHeap.push({ ...item });
    this.bubbleUp(this.maxHeap, this.maxHeap.length - 1, false);

    this.saveData();
    return item;
  }

  extract_min() {
    if (this.is_empty()) return null;

    const minItem = this.minHeap[0];
    this.minHeap = this.minHeap.filter(item => item.id !== minItem.id);

    this.rebuildHeaps();
    this.saveData();

    return minItem;
  }

  extract_max() {
    if (this.is_empty()) return null;

    const maxItem = this.maxHeap[0];
    this.minHeap = this.minHeap.filter(item => item.id !== maxItem.id);

    this.rebuildHeaps();
    this.saveData();

    return maxItem;
  }

  peek() {
    if (this.is_empty()) return null;
    return this.minHeap[0];
  }

  update(id, newPriority) {
    const item = this.minHeap.find(i => i.id === id);

    if (!item) return null;

    item.priority = newPriority;

    this.rebuildHeaps();
    this.saveData();

    return item;
  }

  delete(id) {
    const index = this.minHeap.findIndex(i => i.id === id);

    if (index === -1) return false;

    this.minHeap.splice(index, 1);

    this.rebuildHeaps();
    this.saveData();

    return true;
  }

  is_empty() {
    return this.minHeap.length === 0;
  }
}

module.exports = PersistentPriorityQueue;