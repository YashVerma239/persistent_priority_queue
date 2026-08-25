const PersistentPriorityQueue = require("./module");

const pq = new PersistentPriorityQueue();

// Fresh testing
pq.minHeap = [];
pq.maxHeap = [];
pq.nextId = 1;
pq.saveData();

console.log("=== INSERT ===");
pq.insert(5, "Email");
pq.insert(1, "Bug Fix");
pq.insert(10, "Deployment");

console.log("Min Heap:", pq.minHeap);
console.log("Max Heap:", pq.maxHeap);

console.log("\n=== PEEK ===");
console.log(pq.peek());

console.log("\n=== EXTRACT MIN ===");
console.log(pq.extract_min());

console.log("\nAfter Extract Min:");
console.log(pq.minHeap);

console.log("\n=== EXTRACT MAX ===");
console.log(pq.extract_max());

console.log("\nAfter Extract Max:");
console.log(pq.minHeap);

console.log("\n=== UPDATE ===");
pq.update(1, 2);
console.log(pq.minHeap);

console.log("\n=== DELETE ===");
console.log(pq.delete(1));
console.log(pq.minHeap);

console.log("\n=== IS EMPTY ===");
console.log(pq.is_empty());