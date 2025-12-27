import { Button } from "@/components/ui/button";
import React, { FC } from "react";
import { IoHomeOutline, IoDocumentTextOutline  } from "react-icons/io5";
import { LuMessageSquareMore,LuUsers  } from "react-icons/lu";
import { FaRegBuilding } from "react-icons/fa";
import { GrTask } from "react-icons/gr";
import { GoGear } from "react-icons/go";
import { AiOutlineLogout } from "react-icons/ai";

interface SidebarProps {}

const Sidebar: FC<SidebarProps> = ({ }) => {
return (
    <div className="pb-12 min-h-screen">
        <div className="spacae-y-4 py-4">
            <div className="px-3 py-2">
                <h2 className="mb-2 px-4 text-lg font-semibold">
                    Dashboard 
                </h2>
                <div className="space-y-3">
                    <Button variant={'ghost'} className="w-full justify-start hover:text-primary">
                        <IoHomeOutline className="mr-2 text-lg"/> Home
                    </Button>
                    <Button variant={'ghost'} className="w-full justify-start hover:text-primary">
                        <LuMessageSquareMore className="mr-2 text-lg"/> Messages
                    </Button>
                    <Button variant={'ghost'} className="w-full justify-start  hover:text-primary">
                        <FaRegBuilding className="mr-2 text-lg"/> Company Profile
                    </Button>
                    <Button variant={'ghost'} className="w-full justify-start hover:text-primary">
                        <LuUsers    className="mr-2 text-lg"/> All Aplicants
                    </Button>
                    <Button variant={'ghost'} className="w-full justify-start hover:text-primary">
                        <IoDocumentTextOutline  className="mr-2 text-lg"/> Job Listings
                    </Button>
                    <Button variant={'ghost'} className="w-full justify-start hover:text-primary">
                        <GrTask  className="mr-2 text-lg"/> My Schedule
                    </Button>
                </div>
            </div>
        </div>
        <div className="space-y-4 py-4">
            <div className="px-3 py-2">
                <h2 className="mb-2 px-4 text-lg font-semibold">
                    Settings 
                </h2>
                <Button variant={'ghost'} className="w-full justify-start hover:text-primary">
                        <GoGear  className="mr-2 text-lg"/> Settings
                </Button>
                <Button variant={'ghost'} className="w-full justify-start hover:bg-red-200 text-red-500 hover:text-red-500">
                        <AiOutlineLogout   className="mr-2 text-lg"/> Log out
                </Button>
            </div>
        </div>
    </div>
    );
};

export default Sidebar;
