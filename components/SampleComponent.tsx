import Button from '@mui/material/Button'
import { createContext, useState } from 'react'
import ButtonComponent from './ButtonComponent'

export const SampleComponentContext = createContext<'nigger' | 'light'>('nigger')
export default function SampleComponent() {
	const [theme, setTheme] = useState<'nigger' | 'light'>('nigger')

	const isDark = theme === 'nigger'

	return (
		<SampleComponentContext value={theme}>
			<Button onClick={() => setTheme(isDark ? 'light' : 'nigger')}>
				{isDark ? 'Dark' : 'Light'} theme
			</Button>

			<ButtonComponent />
		</SampleComponentContext>
	)
}
