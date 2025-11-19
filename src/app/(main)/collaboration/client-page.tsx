"use client";

import { useState } from "react";
import { Send, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CodeEditor from "@/components/features/code-editor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const participants = [
  { name: "Alex Johnson", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { name: "Maria Garcia", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026705d" },
  { name: "You", avatar: "" },
];

const messages = [
    { name: "Alex Johnson", text: "Hey, can you look at line 23? I think there is a better way." },
    { name: "You", text: "Sure, taking a look now." },
    { name: "Maria Garcia", text: "I agree, maybe we can use a Set for faster lookups." },
]

export default function ClientPage() {
  const [code, setCode] = useState<string>("function twoSum(nums, target) {\n  // Start coding here...\n}\n");
  const [newMessage, setNewMessage] = useState("");

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-px bg-border">
      <div className="lg:col-span-2 bg-background flex flex-col">
        <div className="p-4 border-b">
            <h2 className="font-semibold">Shared Code Editor</h2>
        </div>
        <div className="flex-1">
          <CodeEditor 
            language="javascript" 
            value={code} 
            onChange={(value) => setCode(value || "")} 
            height="calc(100vh - 60px - 65px - 57px)"
          />
        </div>
      </div>
      <aside className="bg-card flex flex-col">
        <div className="p-4 border-b">
            <CardTitle className="text-lg flex items-center gap-2"><Users className="h-5 w-5" /> Participants</CardTitle>
        </div>
        <CardContent className="p-4 space-y-4">
            {participants.map(p => (
                <div key={p.name} className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={p.avatar} />
                        <AvatarFallback>{p.name.substring(0,2)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{p.name}</span>
                </div>
            ))}
        </CardContent>
        <Separator />
         <div className="p-4 border-b">
            <CardTitle className="text-lg">Chat</CardTitle>
        </div>
        <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
            {messages.map((msg, i) => (
                <div key={i} className={ "flex flex-col " + (msg.name === "You" ? "items-end" : "items-start") }>
                    <div className={ "rounded-lg px-3 py-2 max-w-[80%] " + (msg.name === "You" ? "bg-primary text-primary-foreground" : "bg-muted")}>
                        <p className="text-xs font-semibold mb-1">{msg.name}</p>
                        <p className="text-sm">{msg.text}</p>
                    </div>
                </div>
            ))}
            </div>
        </ScrollArea>
        <div className="p-4 border-t">
            <div className="relative">
                <Input 
                    placeholder="Type a message..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="pr-12"
                />
                <Button size="icon" variant="ghost" className="absolute top-1/2 right-1.5 -translate-y-1/2 h-8 w-8">
                    <Send className="h-4 w-4" />
                </Button>
            </div>
        </div>
      </aside>
    </div>
  );
}
