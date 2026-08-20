export default function error() {
    return (
        <>
            <div className="flex justify-center items-center h-full w-full">
                <div className="w-3/6 pb-4">
                    <h1 className="text-[20px] pb-3 font-bold text-gray-800">
                        LiveChat 遇到错误
                    </h1>
                    <p className="text-gray-500 text-[15px]">我们无法在服务器中找到该群组，您可以检查终端与服务器的连接，也可以联系管理员。</p>
                </div>
            </div>
        </>
    )
}