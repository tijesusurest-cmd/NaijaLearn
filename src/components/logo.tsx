import { cn } from '@/lib/utils';
import Link from 'next/link';

const Logo = ({ light = false, className, expandOnHover = false }: { light?: boolean, className?: string, expandOnHover?: boolean }) => {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-xl font-bold", !expandOnHover && 'group', className)}>
       <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(light ? 'text-white' : 'text-primary', 'transition-transform duration-300 group-hover:rotate-12')}
      >
        <path
          d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
        <path
          d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></path>
      </svg>
      <span 
        className={cn(
            'font-headline transition-all duration-500', 
            light ? 'text-white' : 'text-foreground',
            expandOnHover && 'md:hidden md:group-hover:block md:w-0 md:group-hover:w-auto'
        )}>
            NaijaLearn
        </span>
    </Link>
  );
};

export default Logo;
