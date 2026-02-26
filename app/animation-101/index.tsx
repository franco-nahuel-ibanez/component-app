import { useAnimation } from '@/hooks/useAnimation';
import ThemedButton from '@/presentation/shared/ThemedButton';
import ThemedView from '@/presentation/shared/ThemedView';
import { Animated, Easing } from 'react-native';

const Animation101Screen = () => {

  const {
    animatedOpacity,
    animatedTop,
    fadeIn,
    fadeOut,
    startMovieTopPosition
  } = useAnimation()

  return (
    <ThemedView
      className='flex-1 justify-center items-center bg-slate-400'
      margin
    >

      <Animated.View
        className='bg-light-secondary dark:bg-dark-primary rounded-xl'
        style={{
          width: 150,
          height: 150,
          opacity: animatedOpacity,
          transform: [{
            translateY: animatedTop
          }]
        }}
      />


      <ThemedButton
        onPress={() => {
          fadeIn({

          })
          startMovieTopPosition({ easing: Easing.bounce, duration: 700 })
        }}
        className='my-2'
      >
        Press In
      </ThemedButton>

      <ThemedButton
        onPress={() => { fadeOut({}) }}
      >
        Press Out
      </ThemedButton>
    </ThemedView>
  );
};
export default Animation101Screen;
