// ==========================================
// РІВЕНЬ 1: Стек на масиві
// ==========================================
class VectorStack {
  private data: string[];
  private count: number;
  private capacity: number;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.data = new Array(capacity);
    this.count = 0;
  }

  isFull(): boolean {
    return this.count === this.capacity;
  }

  isEmpty(): boolean {
    return this.count === 0;
  }

  push(value: string): boolean {
    if (this.isFull()) {
      console.log("Помилка: стек повний!");
      return false;
    }
    
    const num = Number(value.trim());
    if (isNaN(num)) {
      console.log(`Помилка: "${value}" не є числом`);
      return false;
    }

    this.data[this.count] = value.trim();
    this.count++;
    return true;
  }

  pop(): string {
    if (this.isEmpty()) {
      throw new Error("Стек порожній!");
    }
    this.count--;
    return this.data[this.count];
  }

  print(): void {
    if (this.isEmpty()) {
      console.log("Стек порожній");
      return;
    }
    console.log("Стек (від вершини до дна):");
    for (let i = this.count - 1; i >= 0; i--) {
      console.log(`[${i}] -> ${this.data[i]}`);
    }
  }
}

// ==========================================
// РІВЕНЬ 2: Двоспрямований список
// ==========================================
class DoublyNode {
  data: number;
  prev: DoublyNode | null = null;
  next: DoublyNode | null = null;

  constructor(data: number) {
    this.data = data;
  }
}

class DoublyLinkedList {
  private head: DoublyNode | null = null;
  private tail: DoublyNode | null = null;

  isEmpty(): boolean {
    return this.head === null;
  }

  prepend(value: number): void {
    const node = new DoublyNode(value);
    if (this.isEmpty()) {
      this.head = node;
      this.tail = node;
    } else {
      node.next = this.head;
      this.head!.prev = node;
      this.head = node;
    }
  }

  append(value: number): void {
    const node = new DoublyNode(value);
    if (this.isEmpty()) {
      this.head = node;
      this.tail = node;
    } else {
      node.prev = this.tail;
      this.tail!.next = node;
      this.tail = node;
    }
  }

  removeFirst(): number {
    if (this.isEmpty()) throw new Error("Список порожній");
    const val = this.head!.data;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head!.next;
      this.head!.prev = null;
    }
    return val;
  }

  removeLast(): number {
    if (this.isEmpty()) throw new Error("Список порожній");
    const val = this.tail!.data;
    if (this.head === this.tail) {
      this.head = null;
      this.tail = null;
    } else {
      this.tail = this.tail!.prev;
      this.tail!.next = null;
    }
    return val;
  }

  print(): void {
    if (this.isEmpty()) {
      console.log("Список порожній");
      return;
    }
    console.log("Список (від голови до хвоста):");
    let curr = this.head;
    while (curr !== null) {
      console.log(` -> ${curr.data}`);
      curr = curr.next;
    }
  }
}

// ==========================================
// РІВЕНЬ 3: Переміщення
// ==========================================
function transferStackToList(stack: VectorStack, list: DoublyLinkedList): void {
  console.log("\n--- Починаємо переміщення ---");
  while (!stack.isEmpty()) {
    const strVal = stack.pop();
    const num = parseInt(strVal, 10);
    
    if (num % 2 === 0) {
      list.prepend(num);
    } else {
      list.append(num);
    }
  }
}


console.log("=== Рівень 1 ===");
const stack = new VectorStack(5);
stack.push("10");
stack.push("15");
stack.push("22");
stack.push("abc"); 
stack.print();

console.log("\n=== Рівень 2 ===");
const list = new DoublyLinkedList();
list.append(5);
list.prepend(8);
list.append(11);
list.print();

console.log("\n=== Рівень 3 ===");
const stack3 = new VectorStack(10);
const list3 = new DoublyLinkedList();

stack3.push("2");
stack3.push("7");
stack3.push("4");
stack3.push("9");

console.log("Стек ДО:");
stack3.print();

transferStackToList(stack3, list3);

console.log("Стек ПІСЛЯ:");
stack3.print();

console.log("Список ПІСЛЯ (парні зліва, непарні справа):");
list3.print();