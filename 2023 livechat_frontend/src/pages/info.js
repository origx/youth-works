import {UsersIcon, PlusIcon} from "@heroicons/react/outline";

export default function info() {
    return (
        <>
            <div className="w-full pt-10 px-16">
                <div className="py-5">
                    <UsersIcon className="w-16 h-16 text-gray-300"/>
                </div>
                <h1 className="text-[35px] pb-1 font-black text-gray-800">
                    相亲相爱一家人
                </h1>
                <span className="text-gray-500 text-[15px]">
                    26 People · Created in 2020
                </span>

                <div className="pt-5">
                    <div className="inline-block">

                    </div>
                </div>
            </div>
        </>
    )
}