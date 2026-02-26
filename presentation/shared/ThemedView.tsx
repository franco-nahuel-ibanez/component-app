import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { View, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props extends ViewProps {
  margin?: boolean;
  safe?: boolean;
  bgColor?: string;
}

const ThemedView = ({
  className,
  margin = false,
  safe = false,
  bgColor,
  children,
  style,
  ...rest
}: Props) => {
  const bgTheme = useThemeColor({}, "background")
  const backgroundColor = bgColor ?? bgTheme;

  const safeArea = useSafeAreaInsets()

  return (
    //className=""
    <View
      className={`bg-light-background dark:bg-dark-background ${className}`}
      style={[
        {
          backgroundColor,
          flex: 1,
          paddingTop: safe ? safeArea.top : 0,
          marginHorizontal: margin ? 10 : 0
        },
        style
      ]}
      {...rest}
    >
      {children}
    </View>
  );
};

export default ThemedView