import Header from "@/components/Header";
import SideBar from "./components/SideBar";
import HeroInfo from "./components/HeroSection";

export default function HomePage() {
	return (
		<>
			<Header />
			<main dir='rtl' className='flex w-full items-start justify-center'>
				<div className='basis-1/12 min-h-screen'>
					<SideBar />
				</div>
				<div className='basis-11/12 min-h-screen p-6 bg-primary-600'>
					<HeroInfo />
				</div>
			</main>
		</>
	);
}
