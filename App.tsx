import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import './global.css';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import {
  PromptInput,
  PromptInputAction,
  PromptInputActionGroup,
  PromptInputActions,
  PromptInputTextarea,
} from 'components/PromptInput';

import ShimmerText from 'components/ShimmerText';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  LLMResponse,
  LLMResponseAction,
  LLMResponseActionGroup,
  LLMResponseActions,
  LLMResponseContent,
  LLMResponseContentWithFeedback,
} from 'components/LLMResponse';
import ThreeDotsLoader from 'components/ThreeDotsLoader';
import ResponseStream from 'components/ResponseStream';
import {
  ChatContainer,
  ChatContainerRoot,
  ChatContainerContent,
  Message,
  MessageContent,
  exampleChatData,
} from 'components/ChatContainer';
import { ModelSelector, defaultModels, ModelOption } from 'components/ModelSelector';

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<ModelOption>(defaultModels[0]);

  return (
    <SafeAreaView className="flex-1 ">
      {/* <ScreenContent title="Home" path="App.tsx" /> */}

      {/* Model Selector */}
      <View className="border-b border-gray-200 bg-white px-4 py-3">
        <ModelSelector
          selectedModel={selectedModel}
          models={defaultModels}
          onModelChange={setSelectedModel}
        />
      </View>

      {/* Chat Container Demo */}
      <ChatContainerRoot>
        <ChatContainerContent className="pb-48">
          {exampleChatData.map((message) => (
            <Message
              key={message.id}
              className={message.type === 'user' ? 'justify-end' : 'justify-start'}>
              <MessageContent variant={message.type === 'user' ? 'user' : 'assistant'}>
                {message.type === 'assistant' ? (
                  <LLMResponse>
                    <LLMResponseContent content={message.content} />
                    <LLMResponseActions>
                      <LLMResponseActionGroup className="flex-row gap-2">
                        <LLMResponseAction variant="icon" size="sm">
                          <Ionicons name="thumbs-up-outline" size={16} color="#666" />
                        </LLMResponseAction>
                        <LLMResponseAction variant="icon" size="sm">
                          <Ionicons name="copy-outline" size={16} color="#666" />
                        </LLMResponseAction>
                      </LLMResponseActionGroup>
                    </LLMResponseActions>
                  </LLMResponse>
                ) : (
                  message.content
                )}
              </MessageContent>
            </Message>
          ))}
        </ChatContainerContent>
      </ChatContainerRoot>

      {/* Original components for reference - uncomment to see them */}
      {/* <ScrollView>
        <LLMResponse>
          <LLMResponseContentWithFeedback content="This is a test" />
        </LLMResponse>
        <LLMResponse>
          <ResponseStream
            text="Hello, this is a test, how are you?"
            speed={100}
            startDelay={1000}
          />
        </LLMResponse>
        <View className="flex-1 items-center justify-center">
          <LLMResponse>
            <ShimmerText>Thinking...</ShimmerText>
            <ThreeDotsLoader color="black" size={15} />
          </LLMResponse>
        </View>
      </ScrollView> */}

      {/* Prompt Input - Claude */}
      <PromptInput
        value={input}
        onValueChange={setInput}
        isLoading={loading}
        className=" border-2 border-gray-200 bg-white">
        <PromptInputTextarea />
        <PromptInputActions className="justify-end">
          <PromptInputActionGroup className="gap-4">
            <PromptInputAction className="bg-black">
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </PromptInputAction>
            <PromptInputAction variant="button" className="bg-black">
              <Ionicons name="globe-outline" size={18} color="#FFFFFF" />
              <Text className="ml-2 font-medium text-white">Search</Text>
            </PromptInputAction>
            <PromptInputAction className="bg-black">
              <Ionicons name="mic" size={24} color="#FFFFFF" />
            </PromptInputAction>
          </PromptInputActionGroup>
          <PromptInputAction className="bg-black">
            <Ionicons name="arrow-up" size={24} color="#FFFFFF" />
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput>

      {/* Prompt Input - GROK */}
      {/* <PromptInput
        value={input}
        variant="rounded"
        className="mb-0 border-2 border-gray-300 bg-white p-2"
        onValueChange={setInput}
        isLoading={loading}>
        <PromptInputTextarea placeholder="Ask Anything" />
        <PromptInputActions className="justify-end">
          <PromptInputActionGroup className="gap-4">
            <PromptInputAction className="bg-black">
              <Ionicons name="add" size={24} color="#FFFFFF" />
            </PromptInputAction>
            <PromptInputAction variant="button" className="bg-black">
              <Ionicons name="globe-outline" size={18} color="#FFFFFF" />
              <Text className="ml-2 font-medium text-white">Search</Text>
            </PromptInputAction>
          </PromptInputActionGroup>
          <PromptInputAction className="bg-black">
            <Ionicons name="arrow-up" size={24} color="#FFFFFF" />
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput> */}
    </SafeAreaView>
  );
}
