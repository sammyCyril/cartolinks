"use client";
import Image from "next/image";
import Button from "@/app/ui/Button";
import { features as featuresData } from "@/app/data/featuredData";
import Link from "next/link";
import useToggle from "@/app/hooks/useToggle";
import { ChevronDown } from "lucide-react";
import { HeadsetIcon } from "lucide-react";

function Features() {
	const { toggle, toggleState } = useToggle();

	const features = toggle ? featuresData : featuresData.slice(0, 3);

	return (
		<section className='mx-auto max-w-[var(--container-main)] px-[var(--spacing-main)] pt-2 pb-7'>
			<div className='flex justify-between'>
				<h2 className='text-2xl font-bold '>Generate</h2>
				<Button
					className='flex gap-1  bg-white items-center px-2'
					onClick={toggleState}>
					<ChevronDown className='text-blue-700' />
					<p className='text-sm text-blue-700'>
						{toggle === false ? "Show all" : "Hide"}
					</p>
				</Button>
			</div>

			<section className='grid sm:grid-cols-2 lg:grid-cols-3  gap-6 my-5'>
				{features.map((feat, index) => (
					<div key={index} className='flex items-center gap-3 justify-between '>
						<Image
							src={feat.img}
							alt='profile'
							width='50'
							height='100'
							quality={80}
							className='rounded-lg object-contain '
						/>
						<div className='flex-1'>
							<h3 className='text-md font-bold '>
								{feat.title}{" "}
								{feat?.status && (
									<span className='bg-blue-700 py-0.5 px-1 text-white rounded-3xl text-xs'>
										{feat?.status}
									</span>
								)}
							</h3>
							<p className='text-sm'>{feat.text}</p>
						</div>
						<Link
							href='#'
							className='py-1 px-6  rounded-2xl bg-grey-background dark:text-primary-text'>
							Open
						</Link>
					</div>
				))}

			</section>
			<div className="flex justify-between text-1xl">
				<h2 className='text-2xl font-bold '>Gallery</h2>
				  <div className="flex items-end gap-2 justify-between">
				<div className="flex items-center text-black  gap-1 text-sm bg-gray-100 px-3 py-2 hover:bg-white transition rounded-lg">
					<HeadsetIcon className="w-4 h-4" /> Gallery
					
				</div>
				<div className="flex items-center text-black gap-1 text-sm bg-gray-100 px-3 py-2 hover:bg-white transition rounded-lg">
					<HeadsetIcon className="w-4 h-4" /> Support
				</div>
				  </div>
			</div>
		</section>
		
	);
}

export default Features;
