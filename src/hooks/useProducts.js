import { useEffect, useState } from 'react';
import { getProducts, getProductById } from '../api/productsApi.js';

export function useProducts(productId) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ key: '', data: null, error: '' });
  const key = `${productId ?? 'all'}:${attempt}`;
  useEffect(() => {
    const controller = new AbortController();
    const request = productId === undefined ? getProducts(controller.signal) : getProductById(productId, controller.signal);
    request.then((data) => {
      if (!controller.signal.aborted) setState({ key, data, error: '' });
    }).catch((error) => {
      if (!controller.signal.aborted) setState({ key, data: null, error: error.message || 'Ошибка загрузки.' });
    });
    return () => controller.abort();
  }, [productId, attempt, key]);
  return {
    data: state.key === key ? state.data : null,
    isLoading: state.key !== key,
    error: state.key === key ? state.error : '',
    retry: () => setAttempt((value) => value + 1)
  };
}
