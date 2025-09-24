import { useEffect, useState } from 'react'
import type { Post } from '../../app/generated/prisma'

export default function Posts() {
	const [posts, setPosts] = useState<Post[]>([])

	useEffect(() => {
		const getPosts = async () => {
			const response = await fetch('/api/posts')

			const data = await response.json()

			setPosts(data.posts)
		}

		getPosts()
	}, [])

	return (
		<div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center -mt-16'>
			<h1 className='text-4xl font-bold mb-8 font-[family-name:var(--font-geist-sans)] text-[#333333]'>
				Posts
			</h1>
			<ul className='font-[family-name:var(--font-geist-sans)] max-w-2xl space-y-4'>
				{posts.map((post) => (
					<li key={post.id}>
						<span className='font-semibold'>{post.title} </span>
						<span className='text-sm text-gray-600 ml-2'>
							by {post.user.first_name}
						</span>
					</li>
				))}
			</ul>
		</div>
	)
}
