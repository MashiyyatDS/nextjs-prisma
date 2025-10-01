import { useEffect, useState, useTransition } from 'react'

type AsyncDataOptions = {
	immediate?: boolean
}

export default function <T = unknown>(
	callback: () => T | Promise<T>,
	options: AsyncDataOptions = { immediate: true }
) {
	const [data, setData] = useState<T | null>(null)
	const [loading, startLoading] = useTransition()

	const execute = () => {
		startLoading(async () => {
			const result = await Promise.resolve(callback())

			setData(result)
		})
	}

	useEffect(() => {
		if (options.immediate) execute()
	}, [])

	return { loading, data, execute }
}
