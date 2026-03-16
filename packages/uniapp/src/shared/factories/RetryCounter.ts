export class RetryCounter {
  private retryCount = 0;
  private maxRetryCount = 3;

  constructor(maxRetryCount: number) {
    this.maxRetryCount = maxRetryCount;
  }

  canRetry() {
    return this.retryCount < this.maxRetryCount;
  }
  increment() {
    this.retryCount++;
  }
  reset() {
    this.retryCount = 0;
  }
}
