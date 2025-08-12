import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

interface ThreeDotsLoaderProps {
  size?: number;
  color?: string;
  className?: string;
}

export default function ThreeDotsLoader({
  size = 8,
  color = '#000000',
  className = '',
}: ThreeDotsLoaderProps) {
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  useEffect(() => {
    const animationConfig = {
      duration: 600,
      easing: Easing.inOut(Easing.ease),
    };

    dot1.value = withRepeat(withTiming(1, animationConfig), -1, true);

    const timer2 = setTimeout(() => {
      dot2.value = withRepeat(withTiming(1, animationConfig), -1, true);
    }, 200);

    const timer3 = setTimeout(() => {
      dot3.value = withRepeat(withTiming(1, animationConfig), -1, true);
    }, 400);

    return () => {
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const createDotStyle = (sharedValue: Animated.SharedValue<number>) =>
    useAnimatedStyle(() => {
      return {
        opacity: 0.3 + sharedValue.value * 0.7,
        transform: [
          {
            translateY: -sharedValue.value * 4,
          },
          {
            scale: 0.8 + sharedValue.value * 0.2,
          },
        ],
      };
    });

  const dot1Style = createDotStyle(dot1);
  const dot2Style = createDotStyle(dot2);
  const dot3Style = createDotStyle(dot3);

  const dotBaseStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    marginHorizontal: size / 4,
  };

  return (
    <View className={`flex-row items-center justify-center ${className}`}>
      <Animated.View style={[dotBaseStyle, dot1Style]} />
      <Animated.View style={[dotBaseStyle, dot2Style]} />
      <Animated.View style={[dotBaseStyle, dot3Style]} />
    </View>
  );
}

// Bouncing version
export function BouncingDotsLoader({
  size = 8,
  color = '#FFFFFF',
  className = '',
}: ThreeDotsLoaderProps) {
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  useEffect(() => {
    const animationConfig = {
      duration: 500,
      easing: Easing.out(Easing.quad),
    };

    dot1.value = withRepeat(withTiming(1, animationConfig), -1, true);

    const timer2 = setTimeout(() => {
      dot2.value = withRepeat(withTiming(1, animationConfig), -1, true);
    }, 150);

    const timer3 = setTimeout(() => {
      dot3.value = withRepeat(withTiming(1, animationConfig), -1, true);
    }, 300);

    return () => {
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const dot1Style = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: -dot1.value * 12,
        },
      ],
    };
  });

  const dot2Style = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: -dot2.value * 12,
        },
      ],
    };
  });

  const dot3Style = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: -dot3.value * 12,
        },
      ],
    };
  });

  const dotBaseStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    marginHorizontal: size / 3,
  };

  return (
    <View className={`flex-row items-end justify-center ${className}`}>
      <Animated.View style={[dotBaseStyle, dot1Style]} />
      <Animated.View style={[dotBaseStyle, dot2Style]} />
      <Animated.View style={[dotBaseStyle, dot3Style]} />
    </View>
  );
}

// Pulsing version
export function PulsingDotsLoader({
  size = 8,
  color = '#FFFFFF',
  className = '',
}: ThreeDotsLoaderProps) {
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  useEffect(() => {
    const animationConfig = {
      duration: 800,
      easing: Easing.inOut(Easing.ease),
    };

    dot1.value = withRepeat(withTiming(1, animationConfig), -1, true);

    const timer2 = setTimeout(() => {
      dot2.value = withRepeat(withTiming(1, animationConfig), -1, true);
    }, 200);

    const timer3 = setTimeout(() => {
      dot3.value = withRepeat(withTiming(1, animationConfig), -1, true);
    }, 400);

    return () => {
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const dot1Style = useAnimatedStyle(() => {
    return {
      opacity: 0.3 + dot1.value * 0.7,
      transform: [
        {
          scale: 0.5 + dot1.value * 0.5,
        },
      ],
    };
  });

  const dot2Style = useAnimatedStyle(() => {
    return {
      opacity: 0.3 + dot2.value * 0.7,
      transform: [
        {
          scale: 0.5 + dot2.value * 0.5,
        },
      ],
    };
  });

  const dot3Style = useAnimatedStyle(() => {
    return {
      opacity: 0.3 + dot3.value * 0.7,
      transform: [
        {
          scale: 0.5 + dot3.value * 0.5,
        },
      ],
    };
  });

  const dotBaseStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    marginHorizontal: size / 3,
  };

  return (
    <View className={`flex-row items-center justify-center ${className}`}>
      <Animated.View style={[dotBaseStyle, dot1Style]} />
      <Animated.View style={[dotBaseStyle, dot2Style]} />
      <Animated.View style={[dotBaseStyle, dot3Style]} />
    </View>
  );
}
