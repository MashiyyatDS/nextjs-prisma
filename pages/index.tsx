import useAsyncQuery from '../hooks/useAsyncQuery'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Button } from '../src/components/ui/button'

type User = {
	id: string
	first_name: string
	last_name: string
	email: string
}

export default function () {
	const { data: users, loading } = useAsyncQuery<User[]>('https://retoolapi.dev/Lr8I6D/data')

	return (
		<div>
			{users?.map((user, key) => (
				<Card sx={{ minWidth: 275 }} key={key} variant='elevation'>
					<CardContent>
						<Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
							{user.first_name} {user.last_name}
						</Typography>
						<Typography variant='body2'>{user.email}</Typography>
					</CardContent>
					<CardActions>
						<Button>Learn More</Button>
					</CardActions>
				</Card>
			))}
		</div>
	)
}
