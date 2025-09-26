import Button from '@mui/material/Button'
import Pagination from '@mui/material/Pagination'

export default function IndexPage() {
	return (
		<div>
			<Button variant='contained'>Hello world</Button>

			<Pagination count={10} variant='outlined' color='primary' />
		</div>
	)
}
