import React from 'react';
import { View, Text, ScrollView, ViewProps } from 'react-native';
import {
  LLMResponse,
  LLMResponseContent,
  LLMResponseActions,
  LLMResponseActionGroup,
  LLMResponseAction,
} from './LLMResponse';
import { Ionicons } from '@expo/vector-icons';

// Message types for the chat
export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  metadata?: {
    model?: string;
    tokens?: number;
    [key: string]: any;
  };
}

// ChatContainerRoot - Main container for the chat interface
interface ChatContainerRootProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function ChatContainerRoot({ children, className = '', ...props }: ChatContainerRootProps) {
  return (
    <ScrollView className={`flex-1 ${className}`} {...props}>
      {children}
    </ScrollView>
  );
}

// ChatContainerContent - Scrollable content area for messages
interface ChatContainerContentProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
  showsVerticalScrollIndicator?: boolean;
}

export function ChatContainerContent({
  children,
  className = '',
  showsVerticalScrollIndicator = false,
  ...props
}: ChatContainerContentProps) {
  return (
    <ScrollView
      className={`flex-1 px-4 py-2 ${className}`}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      {...props}>
      {children}
    </ScrollView>
  );
}

// Base Message component - flexible container for any message type
interface MessageProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function Message({ children, className = '', ...props }: MessageProps) {
  return (
    <View className={`mb-4 flex-row ${className}`} {...props}>
      {children}
    </View>
  );
}

// MessageContent component for message bubbles
interface MessageContentProps {
  children: React.ReactNode;
  variant?: 'user' | 'assistant';
  className?: string;
}

export function MessageContent({
  children,
  variant = 'user',
  className = '',
}: MessageContentProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'user':
        return 'bg-blue-500 text-white rounded-2xl px-4 py-3';
      case 'assistant':
        return 'bg-gray-50 rounded-2xl';
      default:
        return 'bg-gray-50 rounded-2xl';
    }
  };

  return (
    <View className={`max-w-[80%] ${getVariantStyles()} ${className}`}>
      {typeof children === 'string' ? (
        <Text
          className={variant === 'user' ? 'text-base leading-6 text-white' : 'text-base leading-6'}
          style={{
            fontFamily: 'System',
            fontSize: 16,
            lineHeight: 24,
          }}>
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

// User message component (right-aligned)
interface UserMessageProps {
  message: ChatMessage;
  className?: string;
}

function UserMessage({ message, className = '' }: UserMessageProps) {
  return (
    <Message className={`justify-end ${className}`}>
      <MessageContent variant="user">
        {message.content}
        {message.timestamp && (
          <Text className="mt-1 text-xs text-blue-100">{message.timestamp}</Text>
        )}
      </MessageContent>
    </Message>
  );
}

// Assistant message component (left-aligned)
interface AssistantMessageProps {
  message: ChatMessage;
  showActions?: boolean;
  className?: string;
}

function AssistantMessage({ message, showActions = true, className = '' }: AssistantMessageProps) {
  return (
    <Message className={`justify-start ${className}`}>
      <MessageContent variant="assistant">
        <LLMResponse>
          <LLMResponseContent content={message.content} />
          {showActions && (
            <LLMResponseActions>
              <LLMResponseActionGroup className="flex-row gap-2">
                <LLMResponseAction variant="icon" size="sm">
                  <Ionicons name="thumbs-up-outline" size={16} color="#666" />
                </LLMResponseAction>
                <LLMResponseAction variant="icon" size="sm">
                  <Ionicons name="thumbs-down-outline" size={16} color="#666" />
                </LLMResponseAction>
                <LLMResponseAction variant="icon" size="sm">
                  <Ionicons name="copy-outline" size={16} color="#666" />
                </LLMResponseAction>
              </LLMResponseActionGroup>
              <View className="flex-row gap-2">
                <LLMResponseAction variant="icon" size="sm">
                  <Ionicons name="share-outline" size={16} color="#666" />
                </LLMResponseAction>
                <LLMResponseAction variant="icon" size="sm">
                  <Ionicons name="refresh-outline" size={16} color="#666" />
                </LLMResponseAction>
              </View>
            </LLMResponseActions>
          )}
          {message.timestamp && (
            <Text className="mt-2 text-xs text-gray-500">{message.timestamp}</Text>
          )}
          {message.metadata?.model && (
            <Text className="text-xs text-gray-400">{message.metadata.model}</Text>
          )}
        </LLMResponse>
      </MessageContent>
    </Message>
  );
}

// Main ChatContainer component - now a convenience wrapper
interface ChatContainerProps {
  messages: ChatMessage[];
  showTimestamps?: boolean;
  showActions?: boolean;
  className?: string;
  onMessageAction?: (messageId: string, action: string) => void;
}

export function ChatContainer({
  messages,
  showTimestamps = true,
  showActions = true,
  className = '',
  onMessageAction,
}: ChatContainerProps) {
  return (
    <ChatContainerRoot className={className}>
      <ChatContainerContent>
        {messages.map((message) => {
          switch (message.type) {
            case 'user':
              return <UserMessage key={message.id} message={message} />;
            case 'assistant':
              return (
                <AssistantMessage key={message.id} message={message} showActions={showActions} />
              );
            default:
              return null;
          }
        })}
      </ChatContainerContent>
    </ChatContainerRoot>
  );
}

// Example data structure for easy copy-paste
export const exampleChatData: ChatMessage[] = [
  {
    id: '1',
    type: 'user',
    content: 'Tell me more about PromptKit Native',
    timestamp: '2:30 PM',
  },
  {
    id: '2',
    type: 'assistant',
    content:
      'PromptKit Native is a React Native version of the PromptKit UI library specifically designed for building AI chat applications. It provides a comprehensive set of pre-built components that make it easy to create beautiful, functional chat interfaces.',
    timestamp: '2:31 PM',
    metadata: {
      model: 'Claude 3.5 Sonnet',
      tokens: 150,
    },
  },
];

export default ChatContainer;
