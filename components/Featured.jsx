"use client";
import Image from "next/image";
import Button from "@/app/ui/Button";
import { features as featuresData } from "@/app/data/featuredData";
import Link from "next/link";
import useToggle from "@/app/hooks/useToggle";
import { ChevronDown } from "lucide-react";
import { HeadsetIcon } from "lucide-react";
import { Folder } from "lucide-react";
import { File } from "lucide-react";

function Features() {
	const { toggle, toggleState } = useToggle();

	const features = toggle ? featuresData : featuresData.slice(0, 8);

	return (
		<section className='mx-auto max-w-[var(--container-main)] px-[var(--spacing-main)] pt-2 pb-0'>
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

			<section className='grid sm:grid-cols-2 lg:grid-cols-4  gap-6 my-5'>
				{features.map((feat, index) => (
					<div key={index} className='flex items-center gap-3 justify-between text-sm'>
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
			<div className="flex justify-between text-1xl pb-1">
				<h2 className='text-2xl font-bold '>Gallery</h2>
				  <div className="flex items-end gap-2 justify-between">
				<div className="flex items-center text-black  gap-1 text-sm bg-gray-100 px-3 py-2 hover:bg-white transition rounded-lg">
					<Folder className="w-4 h-4" /> Legal
					
				</div>
				<div className="flex items-center text-black gap-1 text-sm bg-gray-100 px-3 py-2 hover:bg-white transition rounded-lg">
					<File className="w-4 h-4" /> Pricing
				</div>
				  </div>
			</div>
		</section>
		
	);
}

export default Features;
