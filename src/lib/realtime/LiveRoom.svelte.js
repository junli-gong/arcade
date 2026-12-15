export class LiveRoom {
  status = $state('connecting');
  game = $state(null);
  event = $state(null);
  problem = $state('');
  announcement = $state('Connecting to the game room.');
  socket = null;
  timer = null;
  stopped = false;
  connecting = false;
  retries = 0;

  constructor(gameId) {
    this.gameId = gameId;
    this.ticketUrl = `/games/liars-dice/${gameId}/ticket`;
    this.onOnline = () => this.retryNow();
    this.onVisible = () => {
      if (document.visibilityState === 'visible') this.retryNow();
    };
  }

  start() {
    window.addEventListener('online', this.onOnline);
    document.addEventListener('visibilitychange', this.onVisible);
    void this.connect();
  }

  async connect() {
    if (
      this.stopped ||
      this.connecting ||
      this.socket?.readyState === WebSocket.CONNECTING ||
      this.socket?.readyState === WebSocket.OPEN
    )
      return;
    this.connecting = true;
    this.status = this.retries ? 'reconnecting' : 'connecting';
    this.problem = '';
    try {
      const response = await fetch(this.ticketUrl, { method: 'POST' });
      if (response.status === 401) {
        this.status = 'login';
        this.announcement = 'Your session ended. Log in again to play.';
        return;
      }
      if (!response.ok) throw new Error('The game server is unavailable.');
      const { ticket, socketUrl } = await response.json();
      if (this.stopped) return;
      const socket = new WebSocket(socketUrl);
      this.socket = socket;
      socket.onopen = () => {
        socket.send(JSON.stringify({ type: 'auth', payload: { ticket } }));
      };
      socket.onmessage = ({ data }) => {
        let message;
        try {
          message = JSON.parse(data);
        } catch {
          return;
        }
        if (message.type === 'ready') {
          socket.send(JSON.stringify({ type: 'join', payload: { gameId: this.gameId } }));
        } else if (message.type === 'state') {
          this.game = message.payload;
          this.status = 'open';
          this.retries = 0;
          this.problem = '';
          this.announcement = `Room updated. Round ${this.game.round}.`;
        } else if (message.type === 'event') {
          this.event = message.payload;
          this.announcement = this.describeEvent(message.payload);
        } else if (message.type === 'error') {
          this.problem = message.payload?.message || 'The action failed.';
          this.announcement = this.problem;
        }
      };
      socket.onclose = () => {
        if (this.socket === socket) this.socket = null;
        if (!this.stopped && this.status !== 'login') this.scheduleReconnect();
      };
      socket.onerror = () => socket.close();
    } catch {
      if (!this.stopped) this.scheduleReconnect();
    } finally {
      this.connecting = false;
    }
  }

  describeEvent(event) {
    if (event.kind === 'bid') {
      return `${event.username} bids ${event.bid.quantity} of face ${event.bid.face}.`;
    }
    if (event.kind === 'reveal') {
      return `Challenge. ${event.count} matching dice. ${event.players[event.loser].username} loses a die.`;
    }
    if (event.kind === 'forfeit') return `${event.username} forfeits after disconnecting.`;
    if (event.kind === 'gameOver') return 'Game over.';
    return 'Game started.';
  }

  scheduleReconnect() {
    clearTimeout(this.timer);
    this.status = 'reconnecting';
    this.announcement = 'Connection lost. Reconnecting to the game room.';
    const delay = Math.min(10000, 1000 * 2 ** Math.min(this.retries, 3));
    this.retries += 1;
    this.timer = setTimeout(() => void this.connect(), delay + Math.floor(Math.random() * 250));
  }

  retryNow() {
    if (this.stopped || this.status === 'open' || this.status === 'login') return;
    clearTimeout(this.timer);
    void this.connect();
  }

  send(type, payload = {}) {
    if (this.status !== 'open' || this.socket?.readyState !== WebSocket.OPEN) return false;
    this.socket.send(JSON.stringify({ type, payload }));
    this.problem = '';
    return true;
  }

  stop() {
    this.stopped = true;
    clearTimeout(this.timer);
    window.removeEventListener('online', this.onOnline);
    document.removeEventListener('visibilitychange', this.onVisible);
    this.socket?.close(1000, 'Leaving room');
    this.socket = null;
    this.status = 'closed';
  }
}
