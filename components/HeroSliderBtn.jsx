"use client";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import Button from "@/app/ui/Button";
import { useSlider } from "./SliderContext";


function HeroSliderBtn() {
	const { increaseCurSlide, decreaseCurSlide } = useSlider();
	return (
		<aside className='flex gap-4 '>
			<Button className='p-1 rounded-2xl' onClick={decreaseCurSlide}>
				<IoIosArrowBack size='1.35rem' />
			</Button>
			<Button className='p-1 rounded-2xl' onClick={increaseCurSlide}>
				<IoIosArrowForward size='1.35rem' />
			</Button>
		</aside>
	);
}

export default HeroSliderBtn;
