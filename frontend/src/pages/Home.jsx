import { useState } from "react"
const URL = import.meta.env.VITE_API_URL

const Home = () => {
    const [message, setMessage] = useState("")
    const [response, setResponse] = useState("")

    const SendMessage = async (e) => {
        e.preventDefault()
        
        try {
            const res = await fetch(`${URL}/message`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({message}),
            })
            const data = await res.json()
            setResponse(data)
        } catch (err) {
            console.log(err)
        }
    }

    return (
        <div className="w-full max-w-md h-12  gap-3 flex items-center">
            <div className="flex items-center h-full w-full text-sm text-gray-500 bg-white border border-gray-500/30 rounded">
                <button type="button" className="h-full px-3">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="10" />

                        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
                    </svg>
                </button>

                <input
                    onChange={(e) => setMessage(e.target.value)}
                    className="outline-none bg-transparent h-full w-full"
                    type="text"
                    placeholder="Message..."
                />
            </div>

            <button
                onClick={SendMessage}
                type="button"
                className="h-full rounded w-24 text-sm text-white/90 bg-blue-600 font-medium"
            >
                Send
            </button>

              {response && <h1>{response}</h1>}
        </div>
    )
}

export default Home
