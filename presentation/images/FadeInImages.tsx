import { useAnimation } from "@/hooks/useAnimation";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Animated,
  ImageStyle,
  StyleProp,
  View,
} from "react-native";

interface Props {
  uri: string;
  style: StyleProp<ImageStyle>;
}

const FadeInImages = ({ uri, style }: Props) => {
  const [isLoading, setIsLoading] = useState(true);

  const { animatedOpacity, fadeIn } = useAnimation();

  return (
    <View className="justify-center items-center">
      {isLoading && (
        <ActivityIndicator
          size={40}
          color="grey"
          style={{ position: "absolute" }}
        />
      )}
      <Animated.Image
        source={{ uri }}
        onLoad={() => {
          setIsLoading(false);
          fadeIn({});
        }}
        style={[style, { opacity: animatedOpacity }]}
      />
    </View>
  );
};

export default FadeInImages;
