import React from "react";
import {
	Home,
	Dribbble,
	Gamepad2,
	PlayCircle,
	Users2,
	UserPlus2,
	MessageSquare,
	FileText,
	Store,
	Trophy,
} from "lucide-react";

export default function SideBar() {
	const menuItems = [
		{ id: 1, title: "خانه", icon: <Home size={20} /> },
		{ id: 2, title: "ورزش‌ها", icon: <Dribbble size={20} /> },
		{ id: 3, title: "باشگاه‌ها", icon: <Gamepad2 size={20} /> },
		{ id: 4, title: "پخش زنده مسابقات", icon: <PlayCircle size={20} /> },
		{ id: 5, title: "کلاس‌های ورزشی", icon: <Users2 size={20} /> },
		{ id: 6, title: "همبازی", icon: <UserPlus2 size={20} /> },
		{ id: 7, title: "گروه‌های ورزشی", icon: <MessageSquare size={20} /> },
		{ id: 8, title: "بلاگ ورزشی", icon: <FileText size={20} /> },
		{ id: 9, title: "بازارچه ورزشی", icon: <Store size={20} /> },
		{ id: 10, title: "لیگ الو ورزش", icon: <Trophy size={20} /> },
	];

	return (
		<aside className='flex flex-col items-start bg-primary-500 w-full h-screen py-6 px-3 gap-y-6 text-gray-300'>
			{menuItems.map((item) => (
				<button
					key={item.id}
					className='flex items-center justify-start w-full gap-x-3 group hover:text-white transition-all'
				>
					{/* Title */}
					<span className='text-[13px] font-medium opacity-80 group-hover:opacity-100 whitespace-nowrap order-2'>
						{item.title}
					</span>

					{/* Icon */}
					<div className='flex items-center justify-center p-1 rounded-lg group-hover:bg-teal-500/10 group-hover:text-teal-400 transition-colors order-1'>
						{item.icon}
					</div>
				</button>
			))}
		</aside>
	);
}
