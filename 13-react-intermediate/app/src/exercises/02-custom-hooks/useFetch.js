import { useEffect, useState } from 'react';

/**
 * Fetches JSON from `url`. Refetches when the url changes.
 * Returns { data, loading, error, refetch }.
 */
export function useFetch(url) {
  // TODO: state for data, loading, error, and a reloadKey (for refetch)
  // TODO: an effect that fetches `url` with an AbortController, depending on [url, reloadKey]
  // TODO: const refetch = () => ...

  return { data: null, loading: false, error: 'useFetch is not written yet', refetch: () => {} };
}
