import { useEffect, useState } from 'react'
import { Alert, Button, CircularProgress, Stack } from '@mui/material'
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
        if (!controller.signal.aborted) setResult({ status: 'success', data })
      } catch {
        if (!controller.signal.aborted) setResult({ status: 'error' })
      }
    }
    load()
    return () => controller.abort()
  }, [productId, attempt])

  function retry() {
    setResult({ status: 'loading' })
    setAttempt((current) => current + 1)
  }

  if (result.status === 'loading') {
    return (
      <main className="app-main">
        <Stack role="status" alignItems="center" spacing={2}>
          <CircularProgress aria-label="Загрузка товаров" />
          <span>Загрузка товаров…</span>
        </Stack>
      </main>
    )
  }
  if (result.status === 'error') {
    return (
      <main className="app-main">
        <Alert severity="error" action={<Button onClick={retry} color="inherit">Повторить</Button>}>
          Не удалось загрузить данные товаров.
        </Alert>
      </main>
    )
  }
  return children(result.data)
}
