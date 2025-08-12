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

export default function App() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <SafeAreaView className="flex-1">
      <ScreenContent title="Home" path="App.tsx" />
      <ScrollView>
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
      </ScrollView>

      {/* Prompt Input - Claude */}
      <PromptInput
        value={input}
        onValueChange={setInput}
        isLoading={loading}
        className=" border-gray-300 bg-[#30302E]">
        <PromptInputTextarea />
        <PromptInputActions className="justify-end">
          <PromptInputActionGroup className="gap-4">
            <PromptInputAction className="bg-white">
              <Ionicons name="add" size={24} color="#30302E" />
            </PromptInputAction>
            <PromptInputAction variant="button" className="bg-white">
              <Ionicons name="globe-outline" size={18} color="#30302E" />
              <Text className="ml-2 font-medium text-[#30302E]">Search</Text>
            </PromptInputAction>
            <PromptInputAction className="bg-white">
              <Ionicons name="mic" size={24} color="#30302E" />
            </PromptInputAction>
          </PromptInputActionGroup>
          <PromptInputAction className="bg-white">
            <Ionicons name="arrow-up" size={24} color="#30302E" />
          </PromptInputAction>
        </PromptInputActions>
      </PromptInput>

      {/* Prompt Input - GROK */}
      {/* <PromptInput
        value={input}
        variant="rounded"
        className="border-2 border-gray-300 bg-white p-2"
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
