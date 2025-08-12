import React, { useEffect } from 'react';
import { Text, TextProps, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from 'react-native-reanimated';

interface ShimmerTextProps extends TextProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  shimmerColors?: string[];
}

const ShimmerText: React.FC<ShimmerTextProps> = ({
  children,
  className = '',
  duration = 2000,
  shimmerColors = ['#666666', '#FFFFFF', '#666666'],
  ...textProps
}) => {
  const shimmerAnimation = useSharedValue(0);

  useEffect(() => {
    shimmerAnimation.value = withRepeat(
      withTiming(1, {
        duration,
        easing: Easing.ease,
      }),
      -1,
      false
    );
  }, [shimmerAnimation, duration]);

  const shimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      shimmerAnimation.value,
      [0, 1],
      [-100, 300] // Move from left (-100) to right (300) to create sweep effect
    );

    return {
      transform: [{ translateX }],
    };
  });

  return (
    <View className={`relative overflow-hidden ${className}`}>
      <Text className="text-gray-600" {...textProps}>
        {children}
      </Text>
      <Animated.View className="pointer-events-none absolute inset-0" style={shimmerStyle}>
        <View
          className="h-full"
          style={{
            width: 100,
            backgroundColor: 'rgba(255, 255, 255, 0.5)',
          }}
        />
      </Animated.View>
    </View>
  );
};

export default ShimmerText;
