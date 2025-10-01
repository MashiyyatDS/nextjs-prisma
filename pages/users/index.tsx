import { useState } from 'react'
import { useQuery, useMutation } from '../../hooks/useFetch'
import Button from '@mui/material/Button'

import TextField from '@mui/material/TextField'
import useAsyncData from '../../hooks/useAsyncData'
import axios from 'axios'

//https://retoolapi.dev/Lr8I6D/data
interface User {
	id?: string
	first_name: string
	last_name: string
	email: string
}

export default function Posts() {
	const baseUrl = 'https://retoolapi.dev/Lr8I6D/data'

	const [form, setForm] = useState<User>({ first_name: '', last_name: '', email: '' })

	const [pagination, setPagination] = useState({ page: 1, perPage: 10 })
	const { data: users, loading } = useQuery<User[]>(
		`${baseUrl}?_page=${pagination.page}&_sort=first_name&_per_page=${pagination.perPage}`
	)

	const { execute, loading: creatingUser } = useMutation(baseUrl, 'POST')

	const { execute: executeDeleteUser, loading: deletingUser } = useMutation(
		`${baseUrl}`,
		'DELETE'
	)

	const {
		data,
		loading: loadingUsers,
		execute: loadUsers,
	} = useAsyncData<User[]>(
		async () => {
			try {
				const response = await axios.get(baseUrl)

				return response.data
			} catch (error) {
				throw error
			}
		},
		{
			immediate: false,
		}
	)

	return (
		<div>
			{Object.keys(form).map((formKey, key) => (
				<TextField
					key={key}
					label={formKey}
					variant='outlined'
					size='small'
					value={form[formKey as keyof User]}
					onChange={(e) => setForm({ ...form, [formKey]: e.target.value })}
				/>
			))}

			<Button
				variant='outlined'
				onClick={() => execute({ data: form })}
				loading={creatingUser || loading}>
				Create User
			</Button>

			<Button onClick={loadUsers}>LoadUsers</Button>

			{loadingUsers && <h1>Loading Async Users</h1>}

			{data?.map((user, key) => (
				<h1 key={key}>{user.first_name}</h1>
			))}
			{/*<ul>
				{users?.map((user, key) => (
					<li key={key}>
						{user.first_name} {user.last_name} <br />
						<span>{user.email}</span> <br />
						<Button
							variant='contained'
							size='small'
							onClick={() => executeDeleteUser({ url: `${baseUrl}/${user.id}` })}
							loading={deletingUser}>
							Delete User
						</Button>
					</li>
				))}
			</ul>*/}

			{['Prev', 'Next'].map((pager) => (
				<Button
					key={pager}
					variant='contained'
					size='small'
					disabled={(pagination.page === 1 && pager === 'Prev') || loading}
					onClick={() =>
						setPagination({
							...pagination,
							page: pager === 'Prev' ? pagination.page - 1 : pagination.page + 1,
						})
					}>
					{pager}
				</Button>
			))}
		</div>
	)
}
