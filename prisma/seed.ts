import { PrismaClient, Prisma } from '../app/generated/prisma'

const prisma = new PrismaClient()

const userData: Prisma.UserCreateInput[] = [
	{
		email: 'delossantos.mashiyyat@gmail.com',
		first_name: 'Mashiyyat',
		last_name: 'Delos Santos',
		posts: {
			create: [
				{
					title: 'My First Blog',
					content: `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, consequuntur! Tempore laboriosam cumque suscipit cupiditate fuga. Unde ducimus assumenda explicabo aliquam pariatur, ipsam magni optio iste, porro dicta ea repellendus?`,
					published: true,
				},
			],
		},
	},
]

export async function main() {
	for (const u of userData) {
		await prisma.user.create({ data: u })
	}
}

main()
