import { EventEmitter } from 'events';
import { Logger } from './logger';

class Queue extends EventEmitter {
  private queue: any[] = [];

  enqueue(item: any) {
    this.queue.push(item);
    this.emit('enqueue');
    Logger.info('Item enqueued:', item);
  }

  dequeue() {
    const item = this.queue.shift();
    this.emit('dequeue');
    Logger.info('Item dequeued:', item);
    return item;
  }

  isEmpty(): boolean {
    return this.queue.length === 0;
  }
}

export const queueInstance = new Queue();