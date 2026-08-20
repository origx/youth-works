import {ChatAlt2Icon} from "@heroicons/react/solid";

export default function main() {
    return (
        <>
            <div className="flex w-full h-full flex-col justify-center items-center text-[35px] font-bold text-gray-200">
                <ChatAlt2Icon className="w-[200px] h-[200px] text-gray-100"/>
                <div className="flex justify-center items-center">
                    <span>LiveChat</span>
                    <span
                        className="rounded text-[17px] px-2 ml-2 bg-amber-200 text-amber-600 opacity-60">v3.0</span>
                </div>
            </div>

            {/*<div className="absolute bottom-6 flex w-full justify-center items-center">*/}
            {/*    <div className="rounded-md border border-gray-300 w-9/12">*/}
            {/*        <input autoFocus*/}
            {/*               className="rounded-md focus:outline w-full focus:outline-2 focus:outline-offset-4 focus:outline-indigo-600 py-2 px-4"*/}
            {/*               placeholder="Send a message..."/>*/}
            {/*    </div>*/}
            {/*</div>*/}
        </>
    )
}