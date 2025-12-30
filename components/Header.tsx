import Image from "next/image";
import Profile from "@/public/assets/DSC_0180.jpg";
import {
	Search,
	Bell,
	ShoppingCart,
	Phone,
	Menu,
	Dumbbell,
} from "lucide-react";

export default function Header() {
	return (
		<header
			className='flex items-center justify-between w-full bg-primary-500 h-20 px-4 text-white'
			dir='rtl'
		>
			<div className='flex items-center gap-4'>
				<button className='flex items-center justify-center p-1 hover:bg-white/10 transition-colors rounded-lg'>
					<Menu size={24} className='text-white' />
				</button>
				<div className='flex flex-col items-start leading-tight'>
					<span className='text-lg font-bold tracking-tight'>الو ورزش</span>
				</div>
			</div>

			<div className='flex flex-1 justify-center max-w-2xl px-10'>
				<div className='flex items-center w-full bg-primary-600 rounded-full px-4 py-2 border border-gray-700/30 group focus-within:border-teal-500/50 transition-all'>
					<Dumbbell
						size={18}
						className='text-gray-400 group-focus-within:text-teal-400'
					/>
					<input
						type='text'
						placeholder='جستجو در باشگاه‌ها'
						className='flex-1 bg-transparent border-none outline-none text-sm text-right px-2 placeholder:text-gray-500'
					/>
					<Search
						size={18}
						className='text-gray-400 group-focus-within:text-teal-400'
					/>
				</div>
			</div>

			<div className='flex items-center gap-6'>
				<div className='flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer transition-colors group'>
					<Phone size={18} className='rotate-270' />
					<span className='text-sm font-medium'>۰۲۱-۲۱۲۲۳۱</span>
					<span className='text-xs text-gray-400 group-hover:text-teal-400 transition-colors'>
						تماس با پشتیبانی
					</span>
				</div>

				{/* Icons */}
				<div className='flex items-center gap-4 border-r border-gray-700 pr-6 mr-2'>
					<button className='relative p-1 hover:text-teal-400 transition-colors'>
						<Bell size={20} />
						<span className='absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0d2a33]'></span>
					</button>
					<button className='p-1 hover:text-teal-400 transition-colors'>
						<ShoppingCart size={20} />
					</button>
				</div>

				{/* User Profile */}
				<div className='flex items-center gap-2 rounded-full'>
					<div className='relative size-10 border-2 border-teal-500 overflow-hidden shadow-lg shadow-teal-900/20 rounded-full'>
						<Image
							src={Profile}
							fill
							alt='User'
							className='w-full h-full object-cover'
						/>
					</div>
					<div className='flex flex-col items-start leading-none'>
						<span className='text-sm font-bold'>احسان نیکخوی</span>
						<span className='text-[10px] text-teal-400 mt-1'>خوش آمدی!</span>
					</div>
				</div>
			</div>
		</header>
	);
}
