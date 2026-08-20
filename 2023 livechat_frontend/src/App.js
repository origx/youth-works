import {ChatAlt2Icon, CogIcon, DotsHorizontalIcon, LogoutIcon, PlusIcon, TemplateIcon} from "@heroicons/react/outline";
import {useRef, useState} from "react";
import {NavLink, Route, Routes} from "react-router-dom";

import MainPage from './pages/main'
import ErrorPage from './pages/error'
import InfoPage from './pages/info'
// import ChatPage from './pages/chat'

export default function App() {
    const msgRef = useRef(null)
    const [isUserMenu, setIsUserMenu] = useState(false)
    const [isSideBarClose, setIsSideBarClose] = useState(false)

    const JoinedGroups = [
        {group_name: "错误测试", group_id: "2233a0d4e06696eeddd4140000000d5d"},
        {group_name: "正常群组", group_id: "2233"},
    ]

    const [msgList, setMsgList] = useState([])
    // const [num, setNum] = useState(0)

    // useEffect(() => {
    //     fetch("http://localhost:5212/api/groups/2233a0d4e06696eeddd414d708808d5d/messages")
    //         .then(res => res.json())
    //         .then(data => {
    //             setMsgList(data.data)
    //         })
    //         .catch(err => console.log(err))
    // }, [])


    let conn;
    conn = new WebSocket("ws://127.0.0.1:8080/2233a0d4e06696eeddd414d708808d5d");

    conn.onclose = function () {
        console.log("Connection closed.")
    }
    conn.onmessage = function (evt) {
        const messages = evt.data.split('\n');
        for (let i = 0; i < messages.length; i++) {
            msgList.push(JSON.parse(messages[i]))
        }
        setMsgList(msgList)
    }

    // useEffect(() => {
    //     scrollToBottom()
    // })
    //
    // const scrollToBottom = () => {
    //     const current = msgRef.current
    //     current.scrollIntoView({behavior: 'smooth'})
    // }

    return (
        <>
            <div className={
                isSideBarClose ?
                    "fixed top-0 left-0 bg-gray-100 flex transition-transform duration-200 flex-col translate-x-[-260px] w-[260px] h-screen" :
                    "fixed top-0 left-0 bg-gray-100 flex flex-col w-[260px] h-screen transition-transform duration-200 translate-x-0"
            }>
                <div className="flex w-full h-full flex-col overflow-hidden p-2">
                    <button
                        className="rounded-md flex flex-shrink-0 items-center w-full border border-gray-300 px-4 py-3 text-[14px] hover:bg-gray-200 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600">
                        <PlusIcon className="w-[18px] h-[18px] text-gray-600"/>
                        <span className="pt-0.5 pl-2">新的聊天群组</span>
                    </button>
                    <p className="py-1 px-1 pt-5 text-[12px] text-gray-400">正加入的群组</p>
                    <div className="flex-col overflow-y-auto flex-1">
                        {JoinedGroups.map((v, k) =>
                            <NavLink to={v.group_id} className={
                                ({isActive}) => isActive ?
                                    "rounded-md flex items-center my-1.5 overflow-hidden bg-gray-200 px-4 py-3 text-[14px]" :
                                    "rounded-md flex items-center my-1.5 overflow-hidden hover:bg-gray-200 px-4 py-3 text-[14px]"
                            } key={k}>
                                <ChatAlt2Icon className="w-6 h-6 mr-2.5 text-gray-600"/>
                                <div className="flex flex-1 justify-around items-center">
                                    <div>
                                        <span>{v.group_name}</span>
                                        <p className="text-gray-400 text-[10px]">有 YuanYuBo 等 6 人在线</p>
                                    </div>
                                    <button
                                        className="focus:outline p-0.5 rounded hover:bg-gray-300 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600">
                                        <DotsHorizontalIcon className="w-[18px] h-[18px] text-gray-600"/>
                                    </button>
                                </div>
                            </NavLink>
                        )}
                    </div>
                    <div className="w-full mb-1 h-1 border-t border-gray-300"></div>
                    <button onClick={() => setIsUserMenu(!isUserMenu)}
                            className="w-full focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 rounded-md mb-1 flex items-center justify-between px-3 py-2 text-[13px] hover:bg-gray-200">
                        <div className="flex items-center">
                            <div
                                className="bg-indigo-600 text-white rounded-full w-8 h-8 mr-3 flex justify-center items-center">Y
                            </div>
                            <div className="flex">
                                <span>YuanYuBo</span>
                            </div>
                        </div>
                        <DotsHorizontalIcon className="w-[18px] h-[18px] text-gray-600"/>
                    </button>
                </div>
            </div>
            <div className={
                isSideBarClose ?
                    "flex-1 transition-all duration-200 ml-0 h-screen relative" :
                    "flex-1 transition-all duration-200 ml-[260px] h-screen relative"
            }>
                <button
                    onClick={() => setIsSideBarClose(!isSideBarClose)}
                    className="absolute top-4 left-4 focus:outline p-1.5 rounded hover:bg-gray-100 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600">
                    <TemplateIcon className="w-[20px] h-[20px] text-gray-600"/>
                </button>
                <Routes>
                    <Route path="/" element={<MainPage/>}/>
                    <Route path="/info" element={<InfoPage/>} />
                    <Route path="/2233" element={
                        <div className="flex w-full h-full flex-col">
                            <div className="flex-col overflow-y-auto flex-1">
                                <div className="md:max-w-4xl pt-16 pl-10 pb-20 m-auto">
                                    {msgList.map((k, v) =>
                                        <div key={v} className="flex items-center mx-3 mb-5">
                                            <div
                                                className="bg-indigo-600 text-white rounded-full w-8 h-8 mr-3 flex justify-center items-center">{k.user_name.charAt(0)}
                                            </div>
                                            <div
                                                className="inline rounded-md px-3 py-2 text-[15px] bg-gray-100">{k.msg}</div>
                                        </div>
                                    )}
                                    <div ref={msgRef}/>
                                </div>
                            </div>
                            <div
                                 className="absolute bottom-6 flex w-full justify-center items-center">
                                <div className="rounded-md shadow-2xl mx-5 border border-gray-300 max-w-2xl w-full">
                                    <input autoFocus
                                           className="text-[14px] rounded-md focus:outline w-full focus:outline-2 focus:outline-offset-4 focus:outline-indigo-600 py-2.5 px-4"
                                           placeholder="Send a message..."/>
                                </div>
                            </div>
                        </div>
                    }/>
                    <Route path="*" element={<ErrorPage/>}/>
                </Routes>
            </div>

            <div onClick={() => setIsUserMenu(!isUserMenu)}
                 className="fixed rounded-lg text-white p-1.5 text-[14px] bottom-[70px] left-2 bg-gray-900"
                 style={{display: isUserMenu ? "block" : "none"}}>
                {[
                    {name: "Settings", icon: <CogIcon className="w-[18px] h-[18px]"/>},
                    {name: "Sign out", icon: <LogoutIcon className="w-[18px] h-[18px]"/>},
                ].map((k, v) =>
                    <button key={v}
                            className="w-full flex focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 px-3 py-2 hover:bg-gray-800 rounded-md">
                        <div className="pr-3 text-gray-300">{k.icon}</div>
                        <div className="pr-24">{k.name}</div>
                    </button>
                )}
            </div>
        </>
    );
}
