'use client';

import type { ModelMessage } from 'ai';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ArrowUp } from 'lucide-react';

export default function Page() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ModelMessage[]>([]);


  const handleSend = async () => {
    setMessages(currentMessages => [
      ...currentMessages,
      { role: 'user', content: input },
    ]);

    const response = await fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [...messages, { role: 'user', content: input }],
      }),
    });

    const { messages: newMessages } = await response.json();

    setMessages(currentMessages => [
      ...currentMessages,
      ...newMessages,
    ]);
  }
  return (
    <div className="flex flex-col h-screen items-center mt-10 ">
      
<div className='flex flex-col gap-2  max-w-lg w-full'>
      {messages.map((message, index) => (
        <div key={`${index}`} className={cn(message.role === 'user' ? 'bg-blue-500  text-primary-foreground self-end' : 'bg-secondary self-start', "rounded-xl px-2 py-1 w-fit text-pretty break-words whitespace-pre-wrap")}>
          {typeof message.content === 'string'
            ? message.content
            : message.content
                .filter(part => part.type === 'text')
                .map((part, partIndex) => (
                  <div key={partIndex}>{part.text}</div>
                ))}
        </div>
      ))}
      </div>
      <div className={'flex flex-row gap-2 max-w-lg w-full fixed p-3 bottom-0 bg-white'}>
      <Input
        value={input}
        onChange={event => {
          setInput(event.target.value);
        }}
        onKeyDown={async event => {
          if (event.key === 'Enter') {
            handleSend();
            setInput('');
          }
        }}
      />
        <Button className=' rounded-full bg-blue-500' size='icon' onClick={() =>{ 
        handleSend();
        setInput('');
      }}><ArrowUp strokeWidth={2.5} /></Button>

</div>
    </div>
  );
}
