import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  interpolate,
  Extrapolate,
  runOnJS,
} from 'react-native-reanimated';

export interface ResponseStreamProps {
  text: string;
  speed?: number; // milliseconds between characters/words
  className?: string;
  onComplete?: () => void;
  startDelay?: number; // delay before animation starts
}

const ResponseStream: React.FC<ResponseStreamProps> = ({
  text,
  speed = 50,
  className = '',
  onComplete,
  startDelay = 0,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [words, setWords] = useState<string[]>([]);
  const animationProgress = useSharedValue(0);

  useEffect(() => {
    if (!text) return;
    const wordArray = text.split(' ');
    setWords(wordArray);
    setDisplayedText(text);

    // Start animation after delay
    const timer = setTimeout(() => {
      animationProgress.value = withTiming(
        1,
        { duration: wordArray.length * speed },
        (finished) => {
          if (finished && onComplete) {
            runOnJS(onComplete)();
          }
        }
      );
    }, startDelay);

    return () => clearTimeout(timer);
  }, [text, speed, startDelay, onComplete, animationProgress]);

  return (
    <View className={className}>
      <Text className="text-base">
        {words.map((word, index) => (
          <FadedWord
            key={index}
            word={word}
            index={index}
            totalWords={words.length}
            animationProgress={animationProgress}
            isLastWord={index === words.length - 1}
          />
        ))}
      </Text>
    </View>
  );
};

interface FadedWordProps {
  word: string;
  index: number;
  totalWords: number;
  animationProgress: Animated.SharedValue<number>;
  isLastWord: boolean;
}

const FadedWord: React.FC<FadedWordProps> = ({
  word,
  index,
  totalWords,
  animationProgress,
  isLastWord,
}) => {
  const animatedStyle = useAnimatedStyle(() => {
    const progress = animationProgress.value;
    const wordProgress = interpolate(
      progress,
      [index / totalWords, (index + 1) / totalWords],
      [0, 1],
      'clamp'
    );

    return {
      opacity: withTiming(wordProgress, { duration: 300 }),
      transform: [
        {
          translateY: interpolate(wordProgress, [0, 1], [10, 0], Extrapolate.CLAMP),
        },
      ],
    };
  });

  return (
    <Animated.Text style={animatedStyle}>
      {word}
      {!isLastWord && ' '}
    </Animated.Text>
  );
};

const TypewriterCursor: React.FC = () => {
  const opacity = useSharedValue(1);

  useEffect(() => {
    const animate = () => {
      opacity.value = withTiming(0, { duration: 500 }, () => {
        opacity.value = withTiming(1, { duration: 500 }, () => {
          animate();
        });
      });
    };
    animate();
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.Text style={animatedStyle} className="text-blue-500">
      |
    </Animated.Text>
  );
};

export default ResponseStream;
