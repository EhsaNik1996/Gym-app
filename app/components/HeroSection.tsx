import {
	Star,
	MapPin,
	Clock,
	Phone,
	Heart,
	Share2,
	ChevronLeft,
} from "lucide-react";

export default function HeroInfo() {
	return (
		<div className='w-full flex flex-col gap-4' dir='rtl'>
			{/* 1. Breadcrumbs  */}
			<div className='flex items-center gap-2 text-[10px] text-gray-400'>
				<span className='bg-primary-500 px-3 py-1 rounded-full border border-gray-700/30'>
					مجموعه‌های ورزشی
				</span>
				<ChevronLeft size={10} />
				<span className='bg-primary-500 px-3 py-1 rounded-full border border-gray-700/30'>
					مجموعه‌های ورزشی تهران
				</span>
				<ChevronLeft size={10} />
				<span className='bg-primary-500 px-3 py-1 rounded-full border border-gray-700/30'>
					زمین ورزشی تهران
				</span>
				<ChevronLeft size={10} />
				<span className='bg-primary-500 px-3 py-1 rounded-full border border-gray-700/30 text-teal-400'>
					زمین چمن تهران
				</span>
			</div>

			{/* 2. Main Hero Box */}
			<div className='flex items-center justify-between bg-primary-500 border border-gray-700/30 p-5 w-full shadow-2xl rounded-4xl'>
				<div className='flex items-center gap-8'>
					<div className='flex flex-col items-start gap-3'>
						<h1 className='text-2xl font-black text-white'>
							مجموعه فوتسال ایرانیان
						</h1>

						<div className='flex items-center gap-6 text-gray-300'>
							<div className='flex items-center gap-2'>
								<span className='text-[11px]'>
									ساعات کاری : از ساعت ۰۸:۰۰ تا ۲۲:۰۰
								</span>
								<Clock size={16} className='text-teal-500/70' />
							</div>
							<div className='flex items-center gap-2'>
								<span className='text-[11px]'>
									تهران ، منطقه ۶ ، محله جمالزاده
								</span>
								<MapPin size={16} className='text-teal-500/70' />
							</div>
						</div>
					</div>
				</div>
				<div className='flex flex-col items-center gap-1'>
					<div className='flex items-center gap-1'>
						<span className='text-xl font-bold text-white ml-1'>۴/۵</span>
						<div className='flex items-center gap-0.5'>
							<Star size={14} className='text-gray-600' />
							{[...Array(4)].map((_, i) => (
								<Star
									key={i}
									size={14}
									className='fill-teal-400 text-teal-400'
								/>
							))}
						</div>
					</div>
					<span className='text-[9px] text-gray-500 whitespace-nowrap'>
						بر اساس ۵۷ دیدگاه ورزشکار
					</span>
				</div>
				{/* (Action Buttons) */}
				<div className='flex flex-col basis-1/6 gap-2'>
					<div className='flex gap-2'>
						<button className='flex flex-1 items-center justify-center text-white gap-2 bg-transparent border border-white/40 hover:bg-white/5 py-2 px-3 rounded-xl text-[11px] transition-all'>
							پسند باشگاه <Heart size={14} className='text-gray-400' />
						</button>
						<button className='flex flex-1 items-center justify-center text-white gap-2 bg-transparent border border-white/40 hover:bg-white/5 py-2 px-3 rounded-xl text-[11px] transition-all'>
							اشتراک‌گذاری <Share2 size={14} className='text-gray-400' />
						</button>
					</div>
					<button className='flex items-center justify-between w-full bg-transparent border border-teal-500/60 text-teal-400 py-2 px-4 rounded-xl group hover:bg-teal-500/10 transition-all'>
						<div className='flex items-center gap-2'>
							<Phone size={16} className='rotate-270' />
							<span className='text-xs font-bold'>مشاهده شماره تماس</span>
						</div>
						<ChevronLeft size={16} />
					</button>
				</div>
			</div>
		</div>
	);
}
