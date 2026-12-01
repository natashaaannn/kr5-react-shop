import { useEffect, useState } from 'react'
import { getProducts, getProductById } from '../api/productsApi'

export default function ProductLoader({ productId, children }) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()
    const options = { signal: controller.signal }

    async function load() {
      try {
        const data = productId === undefined
          ? await getProducts(options)
          : await getProductById(productId, options)

        if (!controller.signal.aborted) {
          setResult({ status: 'success', data })
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ status: 'error' })
        }
      }
    }

    load()
    return () => controller.abort()
  }, [productId, attempt])

  function retry() {
    setResult({ status: 'loading' })
    setAttempt((value) => value + 1)
  }

  if (result.status === 'loading') {
    return <main className="app-main" role="status">Загрузка товаров…</main>
  }

  if (result.status === 'error') {
    return (
      <main className="app-main">
        <p role="alert">Не удалось загрузить данные товаров.</p>
        <button type="button" onClick={retry}>Повторить</button>
      </main>
    )
  }

  return children(result.data)
}