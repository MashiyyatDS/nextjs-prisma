import { useEffect, useState, useTransition } from 'react'
import axios, { AxiosRequestConfig } from 'axios'

export default function <T = unknown>(url: string, config?: AxiosRequestConfig) {
	const [data, setData] = useState<T | null>(null)
	const [error, setError] = useState<Error | null>(null)
	const [loading, startLoading] = useTransition()

	useEffect(() => {
		let isMounted = true

		startLoading(async () => {
			try {
				const response = await axios.get<T>(url, config)
				if (isMounted) setData(response.data)
			} catch (err) {
				if (isMounted) setError(err as Error)
			}
		})

		return () => {
			isMounted = false
		}
	}, [url, config])

	return { data, loading, error }
}
