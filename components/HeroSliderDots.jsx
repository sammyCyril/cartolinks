"use client";

import { useSlider } from "./SliderContext";



function HeroSliderDots() {
	const { curSlide, maxSlide: totalSlides } = useSlider();

	return (
		<div className='flex gap-2 mx-auto'>
			{Array.from({ length: totalSlides }).map((_, i) => (
				<div
					key={i}
					className={`w-3 h-3 rounded-full transition ${
						i === curSlide
							? "bg-black"
							: "bg-gray-300 "
					}`}></div>
			))}
		</div>
	);
}

export default HeroSliderDots;
