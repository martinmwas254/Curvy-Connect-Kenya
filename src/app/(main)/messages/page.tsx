
"use client";

import { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockConversations, mockUsers, Message, Conversation } from '@/lib/mockdata';
import { cn } from '@/lib/utils';
import { Send, Search, ArrowLeft, Settings, Mic, StopCircle, Trash2, Plus, Camera, Video, FileText, MapPin, FileAudio, Calendar, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

// Assuming the logged in user is Alekie with ID 9
const LOGGED_IN_USER_ID = 9;
const CHAT_BG_KEY = 'chat-background-image';

export default function MessagesPage() {
    const [conversations, setConversations] = useState(mockConversations);
    const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
    const [newMessage, setNewMessage] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [chatBackground, setChatBackground] = useState<string | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    
    const [recordingStartTime, setRecordingStartTime] = useState<number | null>(null);
    const [recordingTime, setRecordingTime] = useState(0);

    const router = useRouter();
    const searchParams = useSearchParams();
    const { toast } = useToast();
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);
    const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const [audioUrls, setAudioUrls] = useState<Record<number, string>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        try {
            const storedBg = localStorage.getItem(CHAT_BG_KEY);
            if (storedBg) {
                setChatBackground(storedBg);
            }
        } catch (error) {
            console.error("Could not access localStorage:", error);
        }
    }, []);

    useEffect(() => {
        const userId = searchParams.get('userId');
        if (userId) {
            const userIdNum = parseInt(userId, 10);
            const existingConversation = conversations.find(c => c.userId === userIdNum);
            if (existingConversation) {
                setSelectedConversationId(existingConversation.id);
            } else {
                // Create a new conversation
                const newConversation: Conversation = {
                    id: Date.now(),
                    userId: userIdNum,
                    messages: [],
                };
                setConversations(prev => [newConversation, ...prev]);
                setSelectedConversationId(newConversation.id);
            }
        } else if (conversations.length > 0) {
            setSelectedConversationId(conversations[0].id);
        }
    }, [searchParams, conversations]);

    useEffect(() => {
        if (isRecording && recordingStartTime) {
            recordingIntervalRef.current = setInterval(() => {
                setRecordingTime(Date.now() - recordingStartTime);
            }, 1000);
        } else {
            if (recordingIntervalRef.current) {
                clearInterval(recordingIntervalRef.current);
            }
        }
        return () => {
            if (recordingIntervalRef.current) {
                clearInterval(recordingIntervalRef.current);
            }
        };
    }, [isRecording, recordingStartTime]);

    useEffect(() => {
        // Cleanup object URLs on component unmount
        return () => {
            Object.values(audioUrls).forEach(url => URL.revokeObjectURL(url));
        };
    }, [audioUrls]);


    const selectedConversation = conversations.find(c => c.id === selectedConversationId);
    const otherUser = selectedConversation ? mockUsers.find(u => u.id === selectedConversation.userId) : null;

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!newMessage.trim() || !selectedConversation) return;

        const message: Message = {
            id: Date.now(),
            senderId: LOGGED_IN_USER_ID,
            text: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        sendNewMessage(message);
        setNewMessage('');
    };

    const sendNewMessage = (message: Message) => {
        if (!selectedConversation) return;

        if (message.audioBlob) {
            const url = URL.createObjectURL(message.audioBlob);
            setAudioUrls(prev => ({...prev, [message.id]: url}));
        }

        const updatedConversations = conversations.map(c =>
            c.id === selectedConversationId
                ? { ...c, messages: [...c.messages, message] }
                : c
        );
        setConversations(updatedConversations);
    }
    
    const filteredConversations = conversations.filter(convo => {
        const user = mockUsers.find(u => u.id === convo.userId);
        return user?.name.toLowerCase().includes(searchTerm.toLowerCase());
    }).sort((a,b) => {
        const lastMsgA = a.messages[a.messages.length - 1];
        const lastMsgB = b.messages[b.messages.length - 1];
        if (!lastMsgA) return 1;
        if (!lastMsgB) return -1;
        return b.messages.length - a.messages.length;
    })

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const options = {
                audioBitsPerSecond: 128000,
                mimeType: 'audio/webm;codecs=opus'
            };
            
            if (!MediaRecorder.isTypeSupported(options.mimeType)) {
                console.warn(`${options.mimeType} is not supported, falling back to default.`);
                mediaRecorderRef.current = new MediaRecorder(stream);
            } else {
                 mediaRecorderRef.current = new MediaRecorder(stream, options);
            }
            
            audioChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    audioChunksRef.current.push(event.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const audioBlob = new Blob(audioChunksRef.current, { type: options.mimeType });
                const message: Message = {
                    id: Date.now(),
                    senderId: LOGGED_IN_USER_ID,
                    text: '',
                    audioBlob: audioBlob,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                };
                sendNewMessage(message);
                audioChunksRef.current = [];
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            setRecordingStartTime(Date.now());
            setRecordingTime(0);
        } catch (error) {
            console.error("Error accessing microphone:", error);
            toast({
                variant: "destructive",
                title: "Microphone Access Denied",
                description: "Please allow microphone access in your browser settings to send voice notes.",
            });
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
            mediaRecorderRef.current.stop();
        }
        setIsRecording(false);
        setRecordingTime(0);
        setRecordingStartTime(null);
    };
    
    const cancelRecording = () => {
        if (mediaRecorderRef.current) {
            if(mediaRecorderRef.current.state === "recording") {
                mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
                mediaRecorderRef.current.onstop = null;
                mediaRecorderRef.current.stop();
            }
        }
        setIsRecording(false);
        audioChunksRef.current = [];
        setRecordingTime(0);
        setRecordingStartTime(null);
    }

    const formatRecordingTime = (ms: number) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    const handleAttachmentClick = (accept: string) => {
        if (fileInputRef.current) {
            fileInputRef.current.accept = accept;
            fileInputRef.current.click();
        }
    };

    const handleCameraClick = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            // In a real app, you would show this stream in a video element
            toast({
                title: 'Camera Access Granted',
                description: 'You can now take a picture or record a video.',
            });
            // Stop camera stream after a short period for this demo
            setTimeout(() => stream.getTracks().forEach(track => track.stop()), 3000);
        } catch (error) {
            console.error('Error accessing camera:', error);
            toast({
                variant: 'destructive',
                title: 'Camera Access Denied',
                description: 'Please enable camera permissions in your browser settings.',
            });
        }
    };

    const handleLocationClick = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const message: Message = {
                        id: Date.now(),
                        senderId: LOGGED_IN_USER_ID,
                        text: `Location: ${latitude}, ${longitude}`,
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        location: {
                            lat: latitude,
                            long: longitude,
                        }
                    };
                    sendNewMessage(message);
                    toast({
                        title: "Location Sent!",
                        description: "Your current location has been sent.",
                    });
                },
                (error) => {
                     toast({
                        variant: 'destructive',
                        title: 'Location Access Denied',
                        description: 'Please enable location permissions in your browser settings.',
                    });
                    console.error("Error getting location:", error);
                }
            );
        } else {
             toast({
                variant: 'destructive',
                title: 'Geolocation Not Supported',
                description: 'Your browser does not support geolocation.',
            });
        }
    };


    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const fileUrl = URL.createObjectURL(file);
            const message: Message = {
                id: Date.now(),
                senderId: LOGGED_IN_USER_ID,
                text: '',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                file: {
                    name: file.name,
                    type: file.type,
                    url: fileUrl,
                }
            };
            sendNewMessage(message);
        }
        // Reset the input value to allow selecting the same file again
        event.target.value = '';
    };
    
    const attachmentOptions = [
        { icon: ImageIcon, label: "Gallery", action: () => handleAttachmentClick("image/*"), accept: "image/*" },
        { icon: Camera, label: "Camera", action: handleCameraClick, accept: "image/*,video/*" },
        { icon: Video, label: "Video", action: () => handleAttachmentClick('video/*'), accept: 'video/*' },
        { icon: FileText, label: "Document", action: () => handleAttachmentClick('.pdf,.doc,.docx,.txt'), accept: '.pdf,.doc,.docx,.txt' },
        { icon: FileAudio, label: "Audio", action: () => handleAttachmentClick('audio/*'), accept: 'audio/*' },
        { icon: MapPin, label: "Location", action: handleLocationClick },
        { icon: Calendar, label: "Events", action: () => toast({title: "Coming Soon!", description: "Event sharing will be available soon."}) }
    ];

    const renderMessageContent = (msg: Message) => {
        if (audioUrls[msg.id]) {
            return <audio controls src={audioUrls[msg.id]} className="w-full max-w-[250px]" />;
        }
        if (msg.audioBlob) {
             return <p>Loading audio...</p>;
        }
        if (msg.location) {
            return (
                <a href={`https://maps.google.com?q=${msg.location.lat},${msg.location.long}`} target="_blank" rel="noopener noreferrer">
                    <div className="max-w-[250px] rounded-lg overflow-hidden relative">
                         <Image src={`https://placehold.co/250x150`} alt="Map preview" width={250} height={150} className="object-cover" data-ai-hint="map location" />
                         <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white p-2">
                             <MapPin className="h-8 w-8 mb-1"/>
                            <span className="font-bold text-center">Location Shared</span>
                            <span className="text-xs text-center">Click to view on map</span>
                         </div>
                    </div>
                </a>
            )
        }
        if (msg.file) {
            if (msg.file.isLocation) {
                 return (
                    <div className="max-w-[250px] rounded-lg overflow-hidden">
                        <Image src={msg.file.url} alt="Map of Nairobi" width={250} height={150} className="object-cover" data-ai-hint="map nairobi" />
                    </div>
                );
            }
            if (msg.file.type.startsWith('image/')) {
                return (
                    <div className="max-w-[250px] rounded-lg overflow-hidden">
                        <Image src={msg.file.url} alt={msg.file.name} width={250} height={250} className="object-cover"/>
                    </div>
                );
            }
            if(msg.file.type.startsWith('audio/')) {
                return <audio controls src={msg.file.url} className="w-full max-w-[250px]" />;
            }
            return (
                <a href={msg.file.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-secondary/30 p-2 rounded-lg hover:bg-secondary">
                    <FileText className="h-6 w-6" />
                    <span className="truncate">{msg.file.name}</span>
                </a>
            )
        }
        return <p>{msg.text}</p>;
    }


    return (
        <div className="flex flex-col h-full">
             <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            <Card className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 shadow-2xl flex-grow">
                <div className={cn("border-r flex flex-col", selectedConversationId ? "hidden md:flex" : "flex")}>
                    <div className="p-4 border-b">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-bold font-headline">Chats</h2>
                        </div>
                        <div className="mt-4 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input 
                                placeholder="Search chats..." 
                                className="pl-10"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <ScrollArea className="flex-1">
                        {filteredConversations.map(convo => {
                            const user = mockUsers.find(u => u.id === convo.userId);
                            const lastMessage = convo.messages[convo.messages.length - 1];
                            if (!user) return null;
                            return (
                                <div 
                                    key={convo.id} 
                                    className={cn(
                                        "flex items-center gap-4 p-4 cursor-pointer hover:bg-secondary",
                                        selectedConversationId === convo.id && "bg-secondary"
                                    )}
                                    onClick={() => setSelectedConversationId(convo.id)}
                                >
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={user.imageUrl} alt={user.name} />
                                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 truncate">
                                        <p className="font-semibold">{user.name}</p>
                                        <p className="text-sm text-muted-foreground truncate">
                                            {lastMessage ? (
                                                lastMessage.location ? "Location Shared" :
                                                lastMessage.audioBlob ? "Voice Note" : 
                                                lastMessage.file ? lastMessage.file.name :
                                                lastMessage.text
                                            ) : "No messages yet."}
                                        </p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">{lastMessage?.timestamp}</span>
                                </div>
                            )
                        })}
                    </ScrollArea>
                </div>
                
                <div className={cn("md:col-span-2 lg:col-span-3 flex flex-col h-full", selectedConversationId ? "flex" : "hidden md:flex")}>
                    {selectedConversation && otherUser ? (
                        <>
                            <div className="p-4 border-b flex items-center gap-4">
                                <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSelectedConversationId(null)}>
                                    <ArrowLeft />
                                </Button>
                                <Avatar>
                                    <AvatarImage src={otherUser.imageUrl} alt={otherUser.name}/>
                                    <AvatarFallback>{otherUser.name[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold cursor-pointer" onClick={() => router.push(`/profile/${otherUser.id}`)}>{otherUser.name}</h3>
                                    <p className="text-sm text-muted-foreground">Online</p>
                                </div>
                                 <Button asChild variant="ghost" size="icon">
                                    <Link href="/dashboard/settings">
                                        <Settings className="h-5 w-5" />
                                        <span className="sr-only">Settings</span>
                                    </Link>
                                </Button>
                            </div>

                            <div className="flex-1 bg-secondary/30 relative">
                                {chatBackground && (
                                    <Image src={chatBackground} alt="Chat background" layout="fill" objectFit="cover" className="opacity-20" />
                                )}
                                <ScrollArea className="absolute inset-0 p-4">
                                   <div className="flex flex-col gap-4">
                                     {selectedConversation.messages.map(msg => (
                                         <div key={msg.id} className={cn("flex items-end gap-2", msg.senderId === LOGGED_IN_USER_ID ? "justify-end" : "justify-start")}>
                                             {msg.senderId !== LOGGED_IN_USER_ID && <Avatar className="h-8 w-8"><AvatarImage src={otherUser.imageUrl} /></Avatar>}
                                             <div className={cn(
                                                 "max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-2xl z-10",
                                                 msg.senderId === LOGGED_IN_USER_ID 
                                                    ? "bg-primary text-primary-foreground rounded-br-none" 
                                                    : "bg-background text-foreground rounded-bl-none border",
                                                 (msg.file?.type.startsWith('image/') || msg.location) && 'p-0'
                                             )}>
                                                {renderMessageContent(msg)}
                                                <span className="text-xs opacity-70 mt-1 block text-right">{msg.timestamp}</span>
                                             </div>
                                             {msg.senderId === LOGGED_IN_USER_ID && <Avatar className="h-8 w-8"><AvatarImage src={mockUsers.find(u => u.id === LOGGED_IN_USER_ID)?.imageUrl} /></Avatar>}
                                         </div>
                                     ))}
                                   </div>
                                </ScrollArea>
                            </div>

                            <div className="p-4 border-t bg-background">
                                {isRecording ? (
                                     <div className="flex items-center gap-4">
                                        <Button variant="destructive" size="icon" onClick={cancelRecording}>
                                            <Trash2 className="h-5 w-5" />
                                        </Button>
                                        <div className="flex-1 flex items-center justify-center gap-2 text-red-500 font-medium">
                                            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                                            <span>{formatRecordingTime(recordingTime)}</span>
                                        </div>
                                        <Button size="icon" onClick={stopRecording} className="bg-red-500 hover:bg-red-600">
                                            <StopCircle className="h-6 w-6"/>
                                        </Button>
                                    </div>
                                ) : (
                                    <form className="flex items-center gap-2" onSubmit={handleSendMessage}>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button type="button" variant="ghost" size="icon">
                                                    <Plus className="h-6 w-6" />
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-2">
                                                <div className="grid grid-cols-4 gap-2">
                                                    {attachmentOptions.map(option => (
                                                        <Button key={option.label} variant="outline" className="flex flex-col h-20 w-20 items-center justify-center gap-2" onClick={option.action}>
                                                           <option.icon className="h-6 w-6" />
                                                            <span className="text-xs">{option.label}</span>
                                                        </Button>
                                                    ))}
                                                </div>
                                            </PopoverContent>
                                        </Popover>
                                        <Input 
                                            placeholder="Type your message..." 
                                            className="h-12 text-base"
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                        />
                                        <Button type="button" variant="ghost" size="icon" onClick={startRecording}>
                                            <Mic className="h-6 w-6"/>
                                        </Button>
                                        <Button type="submit" size="icon" className="h-12 w-12 flex-shrink-0">
                                            <Send className="h-6 w-6"/>
                                        </Button>
                                    </form>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                            <Image src="https://placehold.co/300x300" alt="Chat" width={300} height={300} data-ai-hint="chat illustration" />
                            <h2 className="text-2xl font-bold font-headline mt-4">Select a chat to start messaging</h2>
                            <p className="text-muted-foreground mt-2">You can start a new conversation by visiting a user's profile.</p>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
}
    

    

    

    

