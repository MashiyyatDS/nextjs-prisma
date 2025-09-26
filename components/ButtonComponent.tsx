import Button from '@mui/material/Button'
import { useContext, useState, useTransition } from 'react'
import { SampleComponentContext } from './SampleComponent'

export default function ButtonComponent() {
	const indexContext = useContext(SampleComponentContext)

	const [isPending, startTransition] = useTransition()

	const [count, setCount] = useState(0)

	async function updateCount(num: number): Promise<number> {
		return new Promise((resolve) => setTimeout(() => resolve(num + 1), 1000))
	}

	function startCounting() {
		startTransition(async () => {
			const newCount = await updateCount(count)

			setCount(newCount)
		})
	}

	return (
		<div>
			<h1>{count}</h1>

			<br />

			<Button
				variant='contained'
				disabled={isPending}
				onClick={() => startCounting()}
				color={indexContext === 'nigger' ? 'secondary' : 'primary'}>
				{isPending ? 'Loading' : 'Add Count'}
			</Button>
		</div>
	)
}
