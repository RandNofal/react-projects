import { useState, useEffect } from "react";

function getBotReply(question, products) {
    const words = question.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ");
    const filteredWords = words.filter(word => word.length > 3);
    const product = products.find(product =>
        filteredWords.some(word =>
            product.title.toLowerCase().includes(word)
        )
    );

    if (product) {
        return `The ${product.title} costs $${product.price.toFixed(2)}.`;
    }

    return "Sorry, I couldn't find that product.";

}

function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{
        id: 1,
        sender: "bot",
        text: "Hi! Ask me about our products or prices."
    }]);
    const [input, setInput] = useState("");
    const [products, setProducts] = useState([]);
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                return response.json();
            })
            .then((data) => {
                setProducts(data);
            })
            .catch((err) => {
                console.log(err.message);
            })
    }, []);
    function handleSubmit(e) {
        e.preventDefault();
        if (input.trim() === "")
            return;
        const userMessage={
           id: Date.now(),
            sender: "user",
            text: input 
        }
        const reply=getBotReply(input, products);
        const botMessage={
            id: userMessage.id+1,
            sender: "bot",
            text: reply
        }
        setMessages([...messages,userMessage,botMessage]);
        setInput("");
    }
    if (!isOpen) {
        return (
            <button onClick={() => {
                setIsOpen(!isOpen);
            }} className="chatbot-toggle" aria-label="Open chat">💬</button>
        );
    }
    else {
        return (
            <div className="chatbot">
                <h2 className="chatbot-header">Shop assistant</h2>
                <div className="chatbot-messages">
                    {messages.map((m) => {
                        return (
                            <p key={m.id} className={"chat-msg " + m.sender}>{m.text}</p>
                        )
                    })}
                </div>
                <form className="chatbot-form" onSubmit={handleSubmit}>
                    <input type="text" value={input} onChange={((event) => {
                        setInput(event.target.value)
                    })}></input>
                    <button type="submit">Send</button>
                </form>
                <button onClick={() => {
                    setIsOpen(!isOpen);
                }} className="chatbot-close" aria-label="Close chat">✕</button>
            </div>
        );
        
    }
}
export default Chatbot;