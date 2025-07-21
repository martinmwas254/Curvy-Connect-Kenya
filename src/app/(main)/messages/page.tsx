
"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { SendHorizonal, Search, Mic } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockConversations, mockUsers } from "@/lib/mockdata";
import type { Conversation, Message } from "@/lib/mockdata";

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0] || null);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = (e: React.FormEvent, type: 'text' | 'audio' = 'text') => {
    e.preventDefault();
    if (type === 'text' && !newMessage.trim()) return;
    if (!selectedConversation) return;

    const message: Message = {
      id: selectedConversation.messages.length + 1,
      sender: "Me",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: type,
      ...(type === 'text' 
          ? { text: newMessage }
          : { audioUrl: "/placeholder-audio.mp3" } // Placeholder for a real audio file URL
      ),
    };

    const updatedConversation = {
        ...selectedConversation,
        messages: [...selectedConversation.messages, message],
    };

    setSelectedConversation(updatedConversation);

    setConversations(conversations.map(c => c.id === updatedConversation.id ? updatedConversation : c));

    if (type === 'text') {
        setNewMessage("");
    }
  };
  
  const getUserById = (id: number) => mockUsers.find(u => u.id === id);

  return (
    <div className="container mx-auto py-8 h-[calc(100vh-144px)]">
      <Card className="h-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 shadow-2xl">
        {/* Conversations List */}
        <div className="col-span-1 border-r flex flex-col">
            <div className="p-4 border-b">
                <h1 className="text-2xl font-bold font-headline">Chats</h1>
                 <div className="mt-4 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search chats..." className="pl-10 h-10" />
                </div>
            </div>
            <div className="flex-1 overflow-y-auto">
                {conversations.map((convo) => {
                    const user = getUserById(convo.userId);
                    if (!user) return null;
                    const lastMessage = convo.messages[convo.messages.length - 1];
                    return (
                        <div
                            key={convo.id}
                            onClick={() => setSelectedConversation(convo)}
                            className={cn(
                                "flex items-center gap-4 p-4 cursor-pointer hover:bg-accent/50",
                                selectedConversation?.id === convo.id && "bg-accent"
                            )}
                        >
                            <Avatar>
                                <AvatarImage src={user.imageUrl} alt={user.name} data-ai-hint="profile photo" />
                                <AvatarFallback>{user.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 overflow-hidden">
                                <p className="font-semibold truncate">{user.name}</p>
                                <p className="text-sm text-muted-foreground truncate">
                                  {lastMessage?.type === 'audio' ? 'Voice message' : lastMessage?.text}
                                </p>
                            </div>
                            <span className="text-xs text-muted-foreground">{lastMessage?.timestamp}</span>
                        </div>
                    );
                })}
            </div>
        </div>

        {/* Chat Panel */}
        <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col h-full">
            {selectedConversation ? (
                <>
                {/* Chat Header */}
                <div className="flex items-center gap-4 p-4 border-b">
                     <Avatar>
                        <AvatarImage src={getUserById(selectedConversation.userId)?.imageUrl} alt={getUserById(selectedConversation.userId)?.name} data-ai-hint="profile photo"/>
                        <AvatarFallback>{getUserById(selectedConversation.userId)?.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                        <Link href={`/profile/${selectedConversation.userId}`} className="font-bold text-lg hover:underline">
                          {getUserById(selectedConversation.userId)?.name}
                        </Link>
                        <p className="text-sm text-green-500">Online</p>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 p-6 overflow-y-auto bg-secondary/30">
                  <div className="space-y-6">
                    {selectedConversation.messages.map((msg) => (
                      <div key={msg.id} className={cn("flex items-end gap-3", msg.sender === "Me" && "justify-end")}>
                        {msg.sender !== 'Me' && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={getUserById(selectedConversation.userId)?.imageUrl} data-ai-hint="profile photo" />
                                <AvatarFallback>{getUserById(selectedConversation.userId)?.name[0]}</AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn(
                          "max-w-xs lg:max-w-md rounded-2xl px-4 py-3 text-sm",
                          msg.sender === "Me"
                            ? "bg-primary text-primary-foreground rounded-br-none"
                            : "bg-background text-foreground rounded-bl-none shadow-sm"
                        )}>
                           {msg.type === 'text' ? (
                                <p>{msg.text}</p>
                            ) : (
                                <audio controls src={msg.audioUrl} className="w-full h-10"></audio>
                            )}
                           <p className={cn("text-xs mt-1", msg.sender === "Me" ? "text-primary-foreground/70" : "text-muted-foreground/70")}>{msg.timestamp}</p>
                        </div>
                         {msg.sender === 'Me' && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src="https://placehold.co/100x100" data-ai-hint="self avatar" />
                                <AvatarFallback>Y</AvatarFallback>
                            </Avatar>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message Input */}
                <div className="p-4 border-t bg-background">
                  <form className="flex items-center gap-4" onSubmit={(e) => handleSendMessage(e, 'text')}>
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="h-12 text-base"
                      autoComplete="off"
                    />
                    <Button type="button" size="icon" className="h-12 w-12 flex-shrink-0" onClick={(e) => handleSendMessage(e, 'audio')}>
                        <Mic />
                        <span className="sr-only">Record voice note</span>
                    </Button>
                    <Button type="submit" size="icon" className="h-12 w-12 flex-shrink-0" disabled={!newMessage.trim()}>
                      <SendHorizonal />
                      <span className="sr-only">Send</span>
                    </Button>
                  </form>
                </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                    <div className="text-center">
                        <h2 className="text-2xl font-headline">Select a conversation</h2>
                        <p>Choose a chat from the left to start messaging.</p>
                    </div>
                </div>
            )}
        </div>
      </Card>
    </div>
  );
}
