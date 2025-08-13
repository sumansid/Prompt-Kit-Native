import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface ModelOption {
  id: string;
  name: string;
  description?: string;
  provider: string;
}

interface ModelSelectorProps {
  selectedModel: ModelOption;
  models: ModelOption[];
  onModelChange: (model: ModelOption) => void;
  className?: string;
}

export function ModelSelector({
  selectedModel,
  models,
  onModelChange,
  className = '',
}: ModelSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleModelSelect = (model: ModelOption) => {
    onModelChange(model);
    setIsOpen(false);
  };

  return (
    <View className={className}>
      {/* Trigger Button */}
      <TouchableOpacity
        onPress={() => setIsOpen(true)}
        className="flex-row items-center justify-between rounded-lg px-3 py-2">
        <View className="flex-1">
          <Text className="font-medium text-gray-900">{selectedModel.name}</Text>
          <Text className="text-sm text-gray-500">{selectedModel.provider}</Text>
        </View>
        <Ionicons name={isOpen ? 'chevron-up' : 'chevron-down'} size={20} color="#6B7280" />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal
        visible={isOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}>
        <TouchableOpacity
          className="flex-1 justify-center bg-black/50 px-4"
          activeOpacity={1}
          onPress={() => setIsOpen(false)}>
          <View className="mx-4 max-h-96 rounded-xl bg-white">
            {/* Header */}
            <View className="border-b border-gray-200 px-4 py-3">
              <Text className="text-lg font-semibold text-gray-900">Select Model</Text>
            </View>

            {/* Model List */}
            <ScrollView className="max-h-80">
              {models.map((model) => (
                <TouchableOpacity
                  key={model.id}
                  onPress={() => handleModelSelect(model)}
                  className={`border-b border-gray-100 px-4 py-3 ${
                    selectedModel.id === model.id ? 'bg-blue-50' : ''
                  }`}>
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text
                        className={`font-medium ${
                          selectedModel.id === model.id ? 'text-blue-600' : 'text-gray-900'
                        }`}>
                        {model.name}
                      </Text>
                      <Text className="text-sm text-gray-500">{model.provider}</Text>
                      {model.description && (
                        <Text className="mt-1 text-xs text-gray-400">{model.description}</Text>
                      )}
                    </View>
                    {selectedModel.id === model.id && (
                      <Ionicons name="checkmark" size={20} color="#2563EB" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

// Example models
export const defaultModels: ModelOption[] = [
  {
    id: 'claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    description: 'Best overall model for complex tasks',
    provider: 'Anthropic',
  },
  {
    id: 'claude-3-haiku',
    name: 'Claude 3 Haiku',
    description: 'Fast and efficient for simple tasks',
    provider: 'Anthropic',
  },
  {
    id: 'gpt-4',
    name: 'GPT-4',
    description: 'Advanced reasoning and analysis',
    provider: 'OpenAI',
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: 'Fast and cost-effective',
    provider: 'OpenAI',
  },
  {
    id: 'gemini-pro',
    name: 'Gemini Pro',
    description: "Google's multimodal AI model",
    provider: 'Google',
  },
];
