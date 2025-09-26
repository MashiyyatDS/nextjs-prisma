import Button from '@mui/material/Button'
import Pagination from '@mui/material/Pagination'
import { log } from 'console'
import { createContext, useContext, useState } from 'react'
import SampleComponent from '../components/SampleComponent'

export default function IndexPage() {
	const [name, setName] = useState('Mashiyyat')
	const [page, setPage] = useState(1)

	const onPagination = (_: React.ChangeEvent<unknown>, value: number): void | undefined => {
		setPage(value)
	}

	const PageContext = createContext('PageContext')

	function getContext() {
		console.log('Working...')
	}

	return (
		<div>
			{/*<h1>Current Page {page}</h1>

			<Button variant='contained'>Hello world</Button>

			<Pagination
				count={1000}
				variant='outlined'
				color='primary'
				page={page}
				onChange={onPagination}
			/>
			<input type='text' value={name} onChange={(e) => setName(e.target.value)} />*/}

			<SampleComponent />
		</div>
	)
}
