import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { Platform, Pressable, Switch } from 'react-native';
import ThemedText from './ThemedText';

interface Props {
  text?: string;
  value: boolean;
  className?: string

  onValueChange: (value: boolean) => void;
}

const isAndroid = Platform.OS === "android";

const ThemedSwitch = ({
  text,
  value,
  className,
  onValueChange
}: Props) => {

  const switchActiveColor = useThemeColor({}, "primary")

  return (
    <Pressable
      className={`flex flex-row mx-2 items-center ${text ? 'justify-between' : 'justify-end'} active:opacity-80 ${className}`}
      onPress={() => onValueChange(!value)}
    >
      {text && <ThemedText type='h2'>{text}</ThemedText>}

      <Switch
        value={value}
        onValueChange={onValueChange}
        thumbColor={isAndroid ? switchActiveColor : ''}
        trackColor={{
          false: "gray",
        }}
      />

    </Pressable>
  )
}

export default ThemedSwitch