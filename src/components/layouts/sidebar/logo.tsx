import React, { FC } from 'react';
import { RiTailwindCssFill } from "react-icons/ri";

interface IndexProps {
  
}

const Logo: FC<IndexProps> = ({}) => {
    return (
        <div className='flex item-center justify-center'> 
            {/* <div className='flex'>
                <RiTailwindCssFill  className='size-6 mr-3'/>
            </div>
            <div className='font-semibold'>
                TailAdmin
            </div> */}
            <div className="flex items-center justify-start w-full px-4">
            <RiTailwindCssFill className="size-8 mr-2" />
            <span className="font-semibold text-2xl">TailAdmin</span>
            </div>
        </div>
    );
};

export default Logo;