import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, query, orderBy, onSnapshot } from 'firebase/firestore';

const firebaseConfig = {
	apiKey: "AIzaSyBjQ7icdYfinFDM2biBqm76X_jG4mIby0I",
	authDomain: "mbstu-studysync.firebaseapp.com",
	projectId: "mbstu-studysync",
	storageBucket: "mbstu-studysync.firebasestorage.app",
	messagingSenderId: "584065774619",
	appId: "1:584065774619:web:160e40b18ddd00d1f934be",
	measurementId: "G-XZW6FR88D0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const Message = () => {
	const [messages, setMessages] = useState([]);
	const [input, setInput] = useState("");

	useEffect(() => {
		const q = query(collection(db, "messages"), orderBy("timestamp"));
		const unsubscribe = onSnapshot(q, (snapshot) => {
			setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
		});
		return () => unsubscribe();
	}, []);

	const sendMessage = async (e) => {
			e.preventDefault();
			if (input.trim() === "") return;
			setInput("");
			await addDoc(collection(db, "messages"), {
				text: input,
				timestamp: new Date()
			});
			document.activeElement.blur();
	};

		return (
			<div className="flex flex-col h-screen box-border pl-2 pb-5 w-[calc(100%-16px)] bg-white">
				<h2 className="pl-2 pt-2 text-xl font-bold mb-4 text-yellow-700">Live Chat</h2>
				<div className="flex-1 overflow-y-auto mb-4 space-y-2 bg-gray-50 rounded-lg p-4 border border-gray-100">
					{messages.length === 0 ? (
						<div className="text-gray-400 text-center">No messages yet.</div>
					) : (
						messages.map(msg => (
							<div key={msg.id} className="flex justify-start">
								<span className="bg-yellow-100 px-3 py-2 rounded-xl text-gray-800 shadow-sm">{msg.text}</span>
							</div>
						))
					)}
				</div>
				<form onSubmit={sendMessage} className="flex gap-2 items-center">
					<input
						type="text"
						value={input}
						onChange={e => setInput(e.target.value)}
						className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
						placeholder="Type a message..."
					/>
					<button type="submit" className="bg-yellow-600 hover:bg-yellow-700 text-white px-5 py-2 rounded-lg font-semibold transition-colors">Send</button>
				</form>
			</div>
		);
};

export default Message;
import React, { useState, useEffect } from 'react';
import { XMarkIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

