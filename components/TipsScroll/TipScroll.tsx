import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";

const tips = [
  "Un café y un propósito claro son todo lo que necesitas para conquistar el día.",
  "El café no solo despierta tu cuerpo, sino también tu mente y espíritu.",
  "Cada taza de café es una oportunidad para un nuevo comienzo y nuevas ideas.",
];

const TipScroll = () => {
  const { width, height } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextInterval = (activeIndex + 1) % tips.length;
      scrollViewRef.current?.scrollTo({
        x: nextInterval * width,
        animated: true,
      });
      setActiveIndex(nextInterval);
    }, 4000); // Cambia cada 4 segundos

    return () => clearInterval(interval);    
  }, [activeIndex]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  return (
    <View className="w-full items-center  space-y-2">
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        onMomentumScrollEnd={handleScroll}
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        className="w-full"
      >
        {tips.map((tip, index) => (
          <View style={{ width: width }} className="px-8 pb-4" key={index}>
            <Text
              key={index}
              className="font-poppinsLight text-center px-8 text-base "
            >
              "{tip}"
            </Text>
          </View>
        ))}
      </ScrollView>
      <View className="flex-row space-x-2">
        {tips.map((_, index) => (
          <View
            key={index}
            className={`w-3 h-3 rounded-full mx-[2] ${
              index === activeIndex ? "bg-brown-200 w-6" : "bg-gray-300"
            }`}
          />
        ))}
      </View>
    </View>
  );
};

export default TipScroll;
