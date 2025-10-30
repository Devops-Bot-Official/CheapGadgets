import { useState } from 'react'

export default function useCart() {
  // Minimal demo hook to avoid runtime errors in Header when app is missing a cart implementation.
  const [count] = useState<number>(0)

  return {
    items: [],
    count,
    add: (_: any) => {},
    remove: (_: any) => {},
    clear: () => {}
  }
}
