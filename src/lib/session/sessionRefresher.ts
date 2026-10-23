import { SERVER_API } from '@/config/api';

type RefreshResult = 'ok' | 'expired' | 'error';

export class SessionRefresher {
  refreshPromise: Promise<RefreshResult> | null;

  constructor() {
    this.refreshPromise = null;
  }

  private async tryRefresh(): Promise<RefreshResult> {
    try {
      const res = await fetch(SERVER_API.AUTH.REFRESH, {
        method: 'POST',
        credentials: 'include',
      });

      if (res.ok) return 'ok';
      if (res.status === 401) return 'expired';

      return 'error';
    } catch {
      return 'error';
    }
  }

  refreshOnce(): Promise<RefreshResult> {
    if (!this.refreshPromise) {
      this.refreshPromise = this.tryRefresh().finally(() => {
        this.refreshPromise = null;
      });
    }

    return this.refreshPromise;
  }
}
