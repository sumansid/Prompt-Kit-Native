import React, { ReactNode } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  TextInputProps,
  ViewProps,
  TouchableOpacityProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Base PromptInput container component
interface PromptInputProps extends ViewProps {
  value: string;
  onValueChange: (value: string) => void;
  isLoading?: boolean;
  onSubmit?: () => void;
  children?: ReactNode;
  className?: string;
  variant?: 'default' | 'rounded';
}

export function PromptInput({
  value,
  onValueChange,
  isLoading = false,
  onSubmit,
  children,
  className = '',
  variant = 'default',
  ...props
}: PromptInputProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'rounded':
        return 'mx-4 mb-4 rounded-3xl bottom-6';
      case 'default':
      default:
        return 'absolute bottom-0 left-0 right-0 rounded-tl-3xl rounded-tr-3xl pb-8 pt-4';
    }
  };

  const getContentPadding = () => {
    switch (variant) {
      case 'rounded':
        return '';
      case 'default':
      default:
        return 'mx-4';
    }
  };

  return (
    <View className={`${getVariantStyles()} ${className}`} {...props}>
      <View className={getContentPadding()}>{children}</View>
    </View>
  );
}

// PromptInput textarea component
interface PromptInputTextareaProps extends Omit<TextInputProps, 'value' | 'onChangeText'> {
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export function PromptInputTextarea({
  value,
  onValueChange,
  className = '',
  disabled = false,
  placeholder = 'Chat with Claude',
  placeholderTextColor = '#9CA3AF',
  ...props
}: PromptInputTextareaProps) {
  return (
    <View className={`rounded-3xl px-2 py-4 ${className}`}>
      <TextInput
        value={value}
        onChangeText={onValueChange}
        placeholder={placeholder}
        placeholderTextColor={placeholderTextColor}
        className="text-base text-white"
        multiline
        textAlignVertical="center"
        editable={!disabled}
        style={{
          fontFamily: 'System',
          fontSize: 16,
          lineHeight: 22,
          minHeight: 20,
        }}
        {...props}
      />
    </View>
  );
}

// PromptInput actions container
interface PromptInputActionsProps extends ViewProps {
  children: ReactNode;
  className?: string;
}

export function PromptInputActions({
  children,
  className = '',
  ...props
}: PromptInputActionsProps) {
  return (
    <View className={`mt-4 flex-row items-center justify-between px-2 ${className}`} {...props}>
      {children}
    </View>
  );
}

// Individual action component for mobile interactions
interface PromptInputActionProps extends TouchableOpacityProps {
  children: ReactNode;
  variant?: 'icon' | 'button' | 'recording';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function PromptInputAction({
  children,
  variant = 'icon',
  size = 'md',
  className = '',
  ...props
}: PromptInputActionProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'button':
        return 'flex-row items-center rounded-full px-6 py-3';
      case 'recording':
        return 'items-center justify-center rounded-full';
      case 'icon':
      default:
        return 'items-center justify-center rounded-full ';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'h-8 w-8';
      case 'lg':
        return 'h-12 w-12';
      case 'md':
      default:
        return 'h-10 w-10';
    }
  };

  const baseStyles = variant === 'button' ? '' : getSizeStyles();

  return (
    <TouchableOpacity className={`${baseStyles} ${getVariantStyles()} ${className}`} {...props}>
      {children}
    </TouchableOpacity>
  );
}

// Action group container for grouping multiple actions
interface PromptInputActionGroupProps extends ViewProps {
  children: ReactNode;
  className?: string;
}

export function PromptInputActionGroup({
  children,
  className = '',
  ...props
}: PromptInputActionGroupProps) {
  return (
    <View className={`flex-row items-center space-x-4 ${className}`} {...props}>
      {children}
    </View>
  );
}

// Example usage component showing the refactored structure
export default function PromptInputWithActions() {
  const [inputValue, setInputValue] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = () => {
    if (inputValue.trim()) {
      setIsLoading(true);
      // Simulate processing
      setTimeout(() => {
        setIsLoading(false);
        setInputValue('');
      }, 2000);
    }
  };

  const handleResearch = () => {
    console.log('Research action triggered');
  };

  const handleAttachment = () => {
    console.log('Attachment action triggered');
  };

  const handleFilter = () => {
    console.log('Filter action triggered');
  };

  const handleMic = () => {
    console.log('Mic action triggered');
  };

  const handleRecording = () => {
    setIsRecording(!isRecording);
  };

  return (
    <PromptInput
      value={inputValue}
      onValueChange={setInputValue}
      isLoading={isLoading}
      onSubmit={handleSubmit}>
      <PromptInputTextarea value={inputValue} onValueChange={setInputValue} disabled={isLoading} />

      <PromptInputActions>
        {/* Left side actions */}
        <PromptInputActionGroup>
          <PromptInputAction onPress={handleAttachment}>
            <Ionicons name="add" size={24} color="#FFFFFF" />
          </PromptInputAction>

          <PromptInputAction onPress={handleFilter}>
            <Ionicons name="filter" size={20} color="#FFFFFF" />
          </PromptInputAction>
        </PromptInputActionGroup>

        {/* Center action */}
        <PromptInputAction variant="button" onPress={handleResearch}>
          <Ionicons name="search" size={18} color="#FFFFFF" />
          <Text className="ml-2 font-medium text-white">Research</Text>
        </PromptInputAction>

        {/* Right side actions */}
        <PromptInputActionGroup>
          <PromptInputAction onPress={handleMic}>
            <Ionicons name="mic" size={20} color="#FFFFFF" />
          </PromptInputAction>

          <PromptInputAction
            variant="recording"
            className={isRecording ? 'bg-red-500' : 'bg-white'}
            onPress={handleRecording}>
            <Ionicons
              name={isRecording ? 'stop' : 'pulse'}
              size={16}
              color={isRecording ? 'white' : 'black'}
            />
          </PromptInputAction>
        </PromptInputActionGroup>
      </PromptInputActions>
    </PromptInput>
  );
}
