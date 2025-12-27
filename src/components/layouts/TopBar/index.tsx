import { Input } from '@/components/ui/input';
import React, { FC } from 'react';
import { RiMenu2Fill } from "react-icons/ri";
import { IoMoonOutline } from "react-icons/io5";
import { CiBellOn } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";

interface TopBarProps {
  
}

const TopBar: FC<TopBarProps> = ({}) => {
  return (
    <div className='flex font-bold text-[20px]'>
        <div>
            <RiMenu2Fill className='size-8 mr-10'/>
        </div>
        <div className='w-[30%]'>
            <Input type="text" placeholder='Search'/>
        </div>
        <div className='ml-auto flex items-center gap-6 mr-6'>
            <IoMoonOutline className='size-8' />
            <CiBellOn className='size-8' />
            <FaRegUser className='size-8' />
        </div>
    </div>
  );
};

export default TopBar;