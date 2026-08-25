# Persistent Priority Queue

A simple persistent priority queue built using **JavaScript (Node.js)**. The queue stores its data in a local `storage.json` file, so the data remains available even after the application is closed and started again.

## Assignment Objective

The goal of this project is to implement a priority queue that supports the required queue operations while keeping its state persistent using file-based storage.

## Features

- Insert a new item with a priority
- Extract the minimum priority item
- Extract the maximum priority item
- Peek at the highest-priority item without removing it
- Update the priority of an existing item
- Delete an item
- Check whether the queue is empty
- Persistent storage using `storage.json`

## Project Structure

```text
persistent-priority-queue/
├── module.js
├── package.json
├── test.js README.md
├── storage.json
└── test.js

## How to Run

Run the project using:

```bash
node test.js
```

## Real-World Use Cases

- Hospital emergency patient prioritization
- CPU process scheduling
- Task scheduling systems
- Network packet prioritization
- Ride and delivery dispatch systems