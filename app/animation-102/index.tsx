import React, { useRef } from 'react';
import { Animated, PanResponder, View } from 'react-native';

const Animation102Screen = () => {

  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: Animated.event([
      null,
      {
        dx: pan.x,
        dy: pan.y,
      },
    ]),
    onPanResponderRelease: () => {
      Animated.spring(
        pan,
        { toValue: { x: 0, y: 0 }, useNativeDriver: false }, // Back to zero
      ).start();
    },
  });
  return (
    <View className='flex-1 justify-center items-center'>
      <Animated.View
        className="bg-light-secondary dark:bg-dark-primary rounded-lg"
        {...panResponder.panHandlers}
        style={[pan.getLayout(), { width: 150, height: 150 }]}
      />
    </View>
  );
};
export default Animation102Screen;
