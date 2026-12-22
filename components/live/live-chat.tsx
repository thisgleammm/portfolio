"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLiveChat, Message } from "@/hooks/use-live-chat";
import { useUser, SignInButton } from "@clerk/nextjs";
import { Send, Users, ArrowDown, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LiveChatWidget() {
  const { user, isSignedIn } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const { messages, sendMessage, isConnected } = useLiveChat(user?.id, isOpen);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (isOpen && isAtBottom) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isAtBottom, isOpen]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const distanceToBottom = target.scrollHeight - target.scrollTop - target.clientHeight;
    setIsAtBottom(distanceToBottom < 60);
  };

  const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem("message") as HTMLInputElement;
    if (input.value.trim() && user) {
      sendMessage(input.value, {
        id: user.id,
        name: user.fullName || "Anonymous",
        image: user.imageUrl,
      });
      input.value = "";
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        size="lg"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="max-sm:size-10 max-sm:px-0"
      >
        <Users aria-hidden="true" className="size-5" />
        <span className="max-sm:sr-only">Live Room</span>
        {!isOpen && messages.length > 0 && <span aria-hidden="true" className="size-2 rounded-full bg-primary" />}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Live Room"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 top-[80px] z-[100] flex h-[600px] max-h-[calc(100dvh-100px)] w-[440px] max-w-[calc(100vw-32px)] flex-col overflow-hidden border-[3px] border-foreground bg-background md:right-6"
          >
            <div className="flex items-center justify-between gap-4 border-b-[3px] border-foreground py-3 pl-5 pr-3">
              <div>
                <h2 className="text-xl">Live Room</h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {isConnected ? `${messages.length} ${messages.length === 1 ? "message" : "messages"}` : "Connecting…"}
                </p>
              </div>
              <Button variant="ghost" size="icon-lg" onClick={() => setIsOpen(false)} aria-label="Close Live Room">
                <X aria-hidden="true" className="size-5" />
              </Button>
            </div>

            <div
              ref={scrollRef}
              onScroll={handleScroll}
              data-lenis-prevent="true"
              className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5"
            >
              {isConnected && messages.length === 0 && (
                <p className="flex h-full items-center justify-center text-center text-muted-foreground">
                  No messages yet. Say hello.
                </p>
              )}

              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <MessageItem key={msg.id} message={msg} />
                ))}
              </AnimatePresence>
            </div>

            {!isAtBottom && (
              <Button
                size="icon-lg"
                onClick={scrollToBottom}
                aria-label="Jump to the newest message"
                className="absolute bottom-24 right-5 z-10"
              >
                <ArrowDown aria-hidden="true" className="size-5" />
              </Button>
            )}

            {isSignedIn ? (
              <form onSubmit={handleSendMessage} className="flex items-center gap-2 border-t-[3px] border-foreground p-3">
                <input
                  name="message"
                  aria-label="Message"
                  placeholder="Write a message…"
                  autoComplete="off"
                  className="h-12 min-w-0 flex-1 bg-muted px-4 placeholder:text-muted-foreground"
                />
                <Button type="submit" size="icon-lg" aria-label="Send message" className="size-12">
                  <Send aria-hidden="true" className="size-5" />
                </Button>
              </form>
            ) : (
              <div className="border-t-[3px] border-foreground p-4">
                <SignInButton mode="modal">
                  <Button size="cta" className="w-full">Log in to send a message</Button>
                </SignInButton>
              </div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageItem({ message }: { message: Message }) {
  // Extract YouTube ID
  const ytMatch = message.content.match(/(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  const videoId = ytMatch ? ytMatch[1] : null;

  // Extract trusted Image / GIF URL
  const imgMatch = message.content.match(/(?:https:\/\/)(?:[a-zA-Z0-9-]+\.)*(?:imgur\.com|giphy\.com|tenor\.com|unsplash\.com|githubusercontent\.com|discordapp\.com|discordapp\.net|twimg\.com)\/[^\s]+\.(?:jpg|jpeg|png|gif|webp)(?:\?[^\s]*)?/i);
  const imageUrl = imgMatch ? imgMatch[0] : null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
        opacity: { duration: 0.2 }
      }}
      className={cn(
        "flex gap-3 w-full",
        message.isMe ? "flex-row-reverse" : "flex-row"
      )}
    >
      {!message.isMe && (
        <div className="relative shrink-0 mt-1">
          <div className="size-10 overflow-hidden rounded-full bg-muted">
            <Image
              src={message.userImage || "https://api.dicebear.com/7.x/avataaars/svg?seed=Ghost"}
              alt={message.userName}
              width={40}
              height={40}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      )}

      <div className={cn(
        "flex flex-col gap-1.5 max-w-[85%]",
        message.isMe ? "items-end" : "items-start",
        (videoId || imageUrl) && "w-[95%] md:w-[85%]"
      )}>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold">{message.userName}</span>
          <span className="shrink-0 text-sm text-muted-foreground">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className={cn(
          "relative break-words px-4 py-3",
          message.isMe
            ? "bg-primary text-primary-foreground"
            : "bg-muted",
          (videoId || imageUrl) && "w-full"
        )}>
          {/* Format links loosely */}
          <span className="whitespace-pre-wrap">
            {message.content.split(/(\s+)/).map((part, i) => 
              part.match(/^https?:\/\//) ? (
                <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {part}
                </a>
              ) : (
                part
              )
            )}
          </span>

          {videoId && (
            <div className="mt-3 relative w-full aspect-video overflow-hidden bg-muted">
              <iframe
                title={`YouTube thumbnail ${videoId}`}
                src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          )}

          {imageUrl && (
            <div className="mt-3 relative w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Chat attachment"
                className="w-full h-auto max-h-[300px] object-cover"
                loading="lazy"
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
