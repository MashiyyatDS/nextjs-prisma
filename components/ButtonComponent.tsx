import Button from '@mui/material/Button'
import { useContext, useState, useTransition } from 'react'
import { SampleComponentContext } from './SampleComponent'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'
import Typography from '@mui/material/Typography'

const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	bgcolor: 'background.paper',
	borderRadius: '5px',
	boxShadow: 24,
	p: 4,
}

export default function ButtonComponent() {
	const indexContext = useContext(SampleComponentContext)

	const [isCounting, startCounting] = useTransition()
	const [count, setCount] = useState(0)
	const [name, setName] = useState('')

	async function toggleCount() {
		const updateCount = (num: number): Promise<number> =>
			new Promise((resolve) => setTimeout(() => resolve(num + 1), 500))

		startCounting(async () => {
			const newCount = await updateCount(count)

			setCount(newCount)
		})
	}

	const [open, setOpen] = useState(false)
	const handleOpen = () => setOpen(true)
	const handleClose = () => setOpen(false)

	return (
		<div>
			<span>{count}</span>

			<br />

			<Button
				variant='contained'
				disabled={isCounting}
				loading={isCounting}
				onClick={() => toggleCount()}
				color={indexContext === 'nigger' ? 'secondary' : 'primary'}>
				{isCounting ? 'Counting...' : 'Add Count'}
			</Button>

			<div>
				<Button onClick={handleOpen}>Open modal</Button>
				<Modal
					aria-labelledby='transition-modal-title'
					aria-describedby='transition-modal-description'
					open={open}
					onClose={handleClose}
					closeAfterTransition
					slotProps={{
						backdrop: {
							timeout: 500,
						},
					}}>
					<Fade in={open}>
						<Box sx={style}>
							<Typography id='transition-modal-title' variant='h6' component='h2'>
								Text in a modal
							</Typography>
							<Typography id='transition-modal-description' sx={{ mt: 2 }}>
								Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
							</Typography>
						</Box>
					</Fade>
				</Modal>
			</div>
		</div>
	)
}
