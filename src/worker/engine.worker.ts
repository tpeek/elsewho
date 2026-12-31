import { answer, type Request } from './answer'

/** Runs the world off the main thread. */
self.onmessage = (e: MessageEvent<Request>) =>
  void answer(e.data).then((response) => self.postMessage(response))
