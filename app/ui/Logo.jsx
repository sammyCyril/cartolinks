import Image from "next/image";

function Logo({ className = "" }) {
  return (
    <figure className={`relative w-[2rem] h-[2rem] ${className}`}>
      <Image
        src="/cartlink.png"  
        alt="logo"
        fill
        quality={100}
        placeholder="empty" 
        className="object-contain rounded-3xl"
      />
    </figure>
  );
}

export default Logo;
