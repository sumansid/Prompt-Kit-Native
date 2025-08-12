import React, { ReactNode } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ViewProps,
  TouchableOpacityProps,
  TextProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Base LLMResponse container component
interface LLMResponseProps extends ViewProps {
  children?: ReactNode;
  className?: string;
}

export function LLMResponse({ children, className = '', ...props }: LLMResponseProps) {
  return (
    <View className={`mb-4 p-4 ${className}`} {...props}>
      {children}
    </View>
  );
}

// LLMResponse content component for displaying response text
interface LLMResponseContentProps extends TextProps {
  content: string;
  isLoading?: boolean;
  className?: string;
}

export function LLMResponseContent({
  content,
  isLoading = false,
  className = '',
  ...props
}: LLMResponseContentProps) {
  if (isLoading) {
    return (
      <View className={`mb-3 ${className}`}>
        <Text className="text-base text-black">Thinking...</Text>
      </View>
    );
  }

  return (
    <ScrollView className={`mb-3 max-h-96 ${className}`} nestedScrollEnabled>
      <Text
        className="text-base leading-6"
        style={{
          fontFamily: 'System',
          fontSize: 16,
          lineHeight: 24,
        }}
        {...props}>
        {content}
      </Text>
    </ScrollView>
  );
}

// LLMResponse actions container
interface LLMResponseActionsProps extends ViewProps {
  children: ReactNode;
  className?: string;
}

export function LLMResponseActions({
  children,
  className = '',
  ...props
}: LLMResponseActionsProps) {
  return (
    <View className={`flex-row items-center justify-between ${className}`} {...props}>
      {children}
    </View>
  );
}

// Individual feedback action component
interface LLMResponseActionProps extends TouchableOpacityProps {
  children: ReactNode;
  variant?: 'icon' | 'text' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  className?: string;
}

export function LLMResponseAction({
  children,
  variant = 'icon',
  size = 'md',
  active = false,
  className = '',
  ...props
}: LLMResponseActionProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'text':
        return 'flex-row items-center rounded-lg  px-3 py-2';
      case 'destructive':
        return 'items-center justify-center rounded-lg bg-red-500/10';
      case 'icon':
      default:
        return `items-center justify-center rounded-lg ${active ? 'bg-blue-500/20' : 'bg-white'}`;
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

  const baseStyles = variant === 'text' ? '' : getSizeStyles();

  return (
    <TouchableOpacity className={`${baseStyles} ${getVariantStyles()} ${className}`} {...props}>
      {children}
    </TouchableOpacity>
  );
}

// Action group container for grouping multiple feedback actions
interface LLMResponseActionGroupProps extends ViewProps {
  children: ReactNode;
  className?: string;
}

export function LLMResponseActionGroup({
  children,
  className = '',
  ...props
}: LLMResponseActionGroupProps) {
  return (
    <View className={`flex-row items-center space-x-3 ${className}`} {...props}>
      {children}
    </View>
  );
}

// Feedback state type
interface FeedbackState {
  liked: boolean;
  disliked: boolean;
  copied: boolean;
  shared: boolean;
}

interface LLMResponseContentWithFeedbackProps extends LLMResponseContentProps {
  content: string;
  isLoading?: boolean;
  className?: string;
}

export function LLMResponseContentWithFeedback({
  content,
  isLoading = false,
  className = '',
  ...props
}: LLMResponseContentWithFeedbackProps) {
  return (
    <LLMResponse>
      <LLMResponseContent content={content} isLoading={isLoading} />
      <LLMResponseActions>
        <LLMResponseActionGroup className="flex-row gap-4">
          <LLMResponseAction variant="icon" size="sm">
            <Ionicons name="thumbs-up-sharp" size={18} color="#000000" />
          </LLMResponseAction>
          <LLMResponseAction variant="icon" size="sm">
            <Ionicons name="thumbs-down-sharp" size={18} color="#000000" />
          </LLMResponseAction>
          <LLMResponseAction variant="icon" size="sm">
            <Ionicons name="copy" size={18} color="#000000" />
          </LLMResponseAction>
        </LLMResponseActionGroup>
      </LLMResponseActions>
    </LLMResponse>
  );
}

// Example
export default function LLMResponseWithFeedback() {
  const [feedback, setFeedback] = React.useState<FeedbackState>({
    liked: false,
    disliked: false,
    copied: false,
    shared: false,
  });
  const [isLoading, setIsLoading] = React.useState(false);

  const sampleResponse = `Here's a comprehensive response to your question. This component demonstrates how to structure feedback actions for LLM responses, including like/dislike, copy, share, and other interaction options.

The component follows the same compositional pattern as PromptInput, making it easy to customize and extend with additional feedback mechanisms.`;

  const handleLike = () => {
    setFeedback((prev) => ({
      ...prev,
      liked: !prev.liked,
      disliked: false, // Reset dislike if liking
    }));
  };

  const handleDislike = () => {
    setFeedback((prev) => ({
      ...prev,
      disliked: !prev.disliked,
      liked: false, // Reset like if disliking
    }));
  };

  const handleCopy = () => {
    setFeedback((prev) => ({ ...prev, copied: true }));
    // Reset copied state after 2 seconds
    setTimeout(() => {
      setFeedback((prev) => ({ ...prev, copied: false }));
    }, 2000);
  };

  const handleShare = () => {
    console.log('Share action triggered');
    setFeedback((prev) => ({ ...prev, shared: !prev.shared }));
  };

  const handleRegenerate = () => {
    setIsLoading(true);
    // Simulate regeneration
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const handleReport = () => {
    console.log('Report action triggered');
  };

  const handleBookmark = () => {
    console.log('Bookmark action triggered');
  };

  return (
    <LLMResponse>
      <LLMResponseContent content={sampleResponse} isLoading={isLoading} />

      <LLMResponseActions>
        {/* Left side - Primary feedback actions */}
        <LLMResponseActionGroup>
          <LLMResponseAction active={feedback.liked} onPress={handleLike}>
            <Ionicons
              name={feedback.liked ? 'thumbs-up' : 'thumbs-up-outline'}
              size={18}
              color={feedback.liked ? '#3B82F6' : '#FFFFFF'}
            />
          </LLMResponseAction>

          <LLMResponseAction active={feedback.disliked} onPress={handleDislike}>
            <Ionicons
              name={feedback.disliked ? 'thumbs-down' : 'thumbs-down-outline'}
              size={18}
              color={feedback.disliked ? '#EF4444' : '#FFFFFF'}
            />
          </LLMResponseAction>

          <LLMResponseAction onPress={handleCopy}>
            <Ionicons
              name={feedback.copied ? 'checkmark' : 'copy-outline'}
              size={18}
              color={feedback.copied ? '#10B981' : '#FFFFFF'}
            />
          </LLMResponseAction>
        </LLMResponseActionGroup>

        {/* Center - Regenerate action */}
        <LLMResponseAction variant="text" onPress={handleRegenerate}>
          <Ionicons name="refresh" size={16} color="#FFFFFF" />
          <Text className="ml-2 text-sm font-medium text-white">
            {isLoading ? 'Regenerating...' : 'Regenerate'}
          </Text>
        </LLMResponseAction>

        {/* Right side - Secondary actions */}
        <LLMResponseActionGroup>
          <LLMResponseAction onPress={handleShare}>
            <Ionicons name="share-outline" size={18} color="#FFFFFF" />
          </LLMResponseAction>

          <LLMResponseAction onPress={handleBookmark}>
            <Ionicons name="bookmark-outline" size={18} color="#FFFFFF" />
          </LLMResponseAction>

          <LLMResponseAction variant="destructive" onPress={handleReport}>
            <Ionicons name="flag-outline" size={18} color="#EF4444" />
          </LLMResponseAction>
        </LLMResponseActionGroup>
      </LLMResponseActions>
    </LLMResponse>
  );
}
